import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';

import { Client } from '../../../models/client.model';
import { Skill } from '../../../models/skill.model';
import {
  CreateRequirementRequest,
  Requirement
} from '../../../models/requirement.model';

import { RequirementService } from '../../../services/requirement.service';
import { ClientService } from '../../../services/client.service';
import { CurrentUserService } from '../../../services/current-user.service';
import { SkillService } from '../../../services/skill.service';
import { RequirementSkillService } from '../../../services/requirement-skill.service';

import { RequirementSkillSelection } from '../requirement-skill-editor/requirement-skill-editor.component';

@Component({
  selector: 'app-requirement-form',
  standalone: false,
  styleUrl: './requirement-form.component.scss',
  templateUrl: './requirement-form.component.html'
})
export class RequirementForm implements OnInit {

  requirementForm!: FormGroup;

  clients: Client[] = [];
  skills: Skill[] = [];
  selectedSkills: RequirementSkillSelection[] = [];

  isLoading = false;
  isLoadingClients = false;
  isSubmitting = false;

  errorMessage = '';

  constructor(
    private readonly fb: FormBuilder,
    private readonly requirementService: RequirementService,
    private readonly clientService: ClientService,
    private readonly currentUserService: CurrentUserService,
    private readonly skillService: SkillService,
    private readonly requirementSkillService: RequirementSkillService,
    private readonly router: Router,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadFormData();
  }

  initializeForm(): void {
    this.requirementForm = this.fb.group({
      rrNumber: ['', [
        Validators.required,
        Validators.maxLength(50)
      ]],
      clientId: [null, Validators.required],
      title: ['', [
        Validators.required,
        Validators.maxLength(200)
      ]],
      description: ['', Validators.required],
      employmentType: [null],
      location: [''],
      workMode: ['', Validators.required],
      onshoreOrOffshore: ['', Validators.required],
      minExperienceYears: [null, Validators.min(0)],
      maxExperienceYears: [null, Validators.min(0)],
      positionsCount: [1, [
        Validators.required,
        Validators.min(1)
      ]],
      priority: [null],
      targetFillDate: [null]
    });
  }

  loadFormData(): void {
    this.isLoading = true;
    this.isLoadingClients = true;
    this.errorMessage = '';

    forkJoin({
      clients: this.clientService.getAllClients(),
      skills: this.skillService.getAllSkills()
    }).subscribe({
      next: result => {
        this.clients = result.clients.filter(client => client.isActive);
        this.skills = result.skills;

        this.isLoading = false;
        this.isLoadingClients = false;
        this.cdr.markForCheck();
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to load clients and skills.';

        this.isLoading = false;
        this.isLoadingClients = false;
        this.cdr.markForCheck();
      }
    });
  }

  onSkillsChanged(skills: RequirementSkillSelection[]): void {
    this.selectedSkills = skills;
  }

  submitForm(): void {
    this.errorMessage = '';

    if (this.requirementForm.invalid) {
      this.requirementForm.markAllAsTouched();
      return;
    }

    const currentUserId = this.currentUserService.userId;

    if (!currentUserId) {
      this.errorMessage =
        'Unable to identify the logged-in user. Please log in again.';
      return;
    }

    const formValue = this.requirementForm.getRawValue();

    const minExperience = formValue.minExperienceYears;
    const maxExperience = formValue.maxExperienceYears;

    if (
      minExperience !== null &&
      maxExperience !== null &&
      Number(minExperience) > Number(maxExperience)
    ) {
      this.errorMessage =
        'Minimum experience cannot exceed maximum experience.';
      return;
    }

    const request: CreateRequirementRequest = {
      rrNumber: formValue.rrNumber.trim(),
      clientId: Number(formValue.clientId),
      title: formValue.title.trim(),
      description: formValue.description.trim(),
      employmentType: formValue.employmentType || null,
      location: formValue.location?.trim() || null,
      workMode: formValue.workMode,
      onshoreOrOffshore: formValue.onshoreOrOffshore,
      minExperienceYears:
        minExperience === null || minExperience === ''
          ? null : Number(minExperience),
      maxExperienceYears:
        maxExperience === null || maxExperience === ''
          ? null : Number(maxExperience),
      positionsCount: Number(formValue.positionsCount),
      priority: formValue.priority || null,
      createdBy: currentUserId,
      targetFillDate: formValue.targetFillDate || null
    };

    this.isSubmitting = true;

    this.requirementService.createRequirement(request).subscribe({
      next: createdRequirement => {
        this.createRequirementSkills(createdRequirement);
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to create requirement.';
        this.isSubmitting = false;
        this.cdr.markForCheck();
      }
    });
  }

  private createRequirementSkills(requirement: Requirement): void {
    if (this.selectedSkills.length === 0) {
      this.isSubmitting = false;
      this.cdr.markForCheck();
      this.router.navigate(['/requirements', requirement.id]);
      return;
    }

    const requests = this.selectedSkills.map(item =>
      this.requirementSkillService.createRequirementSkill({
        requirementId: requirement.id,
        skillId: item.skillId,
        importance: item.importance,
        minimumYears: item.minimumYears
      })
    );

    forkJoin(requests).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.cdr.markForCheck();
        this.router.navigate(['/requirements', requirement.id]);
      },
      error: error => {
        this.isSubmitting = false;
        this.cdr.markForCheck();
        this.errorMessage =
          'The requirement was created, but one or more skill associations could not be saved. Open the requirement and retry the missing skill associations.';
        this.cdr.markForCheck();
        
          console.error('Requirement skill creation failed:', error);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/requirements']);
  }

  isInvalid(controlName: string): boolean {
    const control = this.requirementForm.get(controlName);

    return !!control &&
      control.invalid &&
      (control.dirty || control.touched);
  }
}
