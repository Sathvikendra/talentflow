import { Component, Input, OnChanges, SimpleChanges, ChangeDetectorRef } from '@angular/core';

import {
  CandidateSkill,
  CreateCandidateSkillRequest
} from '../../../models/candidate-skill.model';
import { Skill } from '../../../models/skill.model';

import { CandidateSkillService } from '../../../services/candidate-skill.service';
import { SkillService } from '../../../services/skill.service';

@Component({
  selector: 'app-candidate-skill-list',
  standalone: false,
  templateUrl: './candidate-skill-list.component.html',
  styleUrl: './candidate-skill-list.component.scss'
})
export class CandidateSkillListComponent implements OnChanges {

  @Input() candidateId: number | null = null;

  candidateSkills: CandidateSkill[] = [];
  skills: Skill[] = [];

  selectedSkillId: number | null = null;
  proficiency = '';
  yearsExperience: number | null = null;
  source = 'MANUAL';

  isLoading = false;
  isSaving = false;

  errorMessage = '';
  successMessage = '';

  constructor(
    private readonly candidateSkillService: CandidateSkillService,
    private readonly skillService: SkillService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['candidateId'] && this.candidateId) {
      this.loadCandidateSkills();
      this.loadAvailableSkills();
    }
  }

  loadCandidateSkills(): void {
    if (!this.candidateId) {
      this.candidateSkills = [];
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.candidateSkillService.getAllCandidateSkills().subscribe({
      next: data => {
        this.candidateSkills = data.filter(
          item => item.candidate?.id === this.candidateId
        );
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to load candidate skills.';
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  loadAvailableSkills(): void {
    this.skillService.getAllSkills().subscribe({
      next: data => {
        this.skills = data;
        this.cdr.markForCheck();
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to load available skills.';
        this.cdr.markForCheck();
      }
    });
  }

  get availableSkills(): Skill[] {
    const existingSkillIds = new Set(
      this.candidateSkills.map(item => item.skill.id)
    );

    return this.skills.filter(
      skill => !existingSkillIds.has(skill.id)
    );
  }

  addCandidateSkill(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.candidateId || !this.selectedSkillId || !this.source.trim()) {
      this.errorMessage =
        'Select a skill and provide its source.';
      return;
    }

    const request: CreateCandidateSkillRequest = {
      candidateId: this.candidateId,
      skillId: this.selectedSkillId,
      proficiency: this.proficiency.trim() || null,
      yearsExperience: this.yearsExperience,
      source: this.source.trim()
    };

    this.isSaving = true;

    this.candidateSkillService.createCandidateSkill(request).subscribe({
      next: () => {
        this.isSaving = false;
        this.successMessage = 'Candidate skill added successfully.';

        this.selectedSkillId = null;
        this.proficiency = '';
        this.yearsExperience = null;
        this.source = 'MANUAL';

        this.cdr.markForCheck();
        this.loadCandidateSkills();
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to add candidate skill.';
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }
}
