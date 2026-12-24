import { Component, Input } from '@angular/core';

import { AiAssessment } from '../../../models/ai-assessment.model';

@Component({
  selector: 'app-interview-question-list',
  standalone: false,
  styleUrl: './interview-question-list.component.scss',
  templateUrl: './interview-question-list.component.html'
})
export class InterviewQuestionList {

  @Input() assessment: AiAssessment | null = null;

  get questions(): unknown {
    return this.assessment?.interviewQuestions ?? null;
  }
}