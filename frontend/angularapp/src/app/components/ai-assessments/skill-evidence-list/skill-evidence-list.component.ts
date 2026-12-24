import { Component, Input } from '@angular/core';

import { AiAssessment } from '../../../models/ai-assessment.model';

@Component({
  selector: 'app-skill-evidence-list',
  standalone: false,
  styleUrl: './skill-evidence-list.component.scss',
  templateUrl: './skill-evidence-list.component.html'
})
export class SkillEvidenceList {

  @Input() assessment: AiAssessment | null = null;

  get evidences(): unknown {
    return this.assessment?.evidence ?? null;
  }
}