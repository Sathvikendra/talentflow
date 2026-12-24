import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { Requirement } from '../../../models/requirement.model';
import { RequirementSkill } from '../../../models/requirement-skill.model';

import { RequirementService } from '../../../services/requirement.service';
import { RequirementSkillService } from '../../../services/requirement-skill.service';

@Component({
  selector: 'app-requirement-detail',
  standalone: false,
  styleUrl: './requirement-detail.component.scss',
  templateUrl: './requirement-detail.component.html'
})
export class RequirementDetail implements OnInit {

  requirement: Requirement | null = null;
  requirementSkills: RequirementSkill[] = [];

  isLoading = false;
  isLoadingSkills = false;
  errorMessage = '';
  skillsErrorMessage = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly requirementService: RequirementService,
    private readonly requirementSkillService: RequirementSkillService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadRequirement();
  }

  loadRequirement(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'Invalid requirement ID.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.requirement = null;

    this.requirementService.getRequirementById(id).subscribe({
      next: data => {
        this.requirement = data;
        this.isLoading = false;
        this.cdr.markForCheck();
        this.loadRequirementSkills(data.id);
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to load requirement.';
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  loadRequirementSkills(requirementId: number): void {
    this.isLoadingSkills = true;
    this.skillsErrorMessage = '';

    this.requirementSkillService.getAllRequirementSkills().subscribe({
      next: data => {
        this.requirementSkills = data.filter(
          item => item.requirement?.id === requirementId
        );
        this.isLoadingSkills = false;
        this.cdr.markForCheck();
      },
      error: error => {
        this.skillsErrorMessage =
          error?.message || 'Unable to load requirement skills.';
        this.isLoadingSkills = false;
        this.cdr.markForCheck();
      }
    });
  }

  getClientName(): string {
    return this.requirement?.client?.clientName || 'Unknown client';
  }

  getCreatedBy(): string {
    const user = this.requirement?.createdBy;

    if (!user) {
      return 'Unknown user';
    }

    return `${user.firstName || ''} ${user.lastName || ''}`.trim()
      || user.username
      || 'Unknown user';
  }

  goBack(): void {
    this.router.navigate(['/requirements']);
  }
}
