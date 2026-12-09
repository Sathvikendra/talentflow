import { Component, OnInit }
from '@angular/core';

import { AiAssessmentService }
from '../../../services/ai-assessment.service';

@Component({
  selector: 'app-ai-assessment-detail',
  standalone: false,
  templateUrl:
    './ai-assessment-detail.component.html',
  styleUrl:
    './ai-assessment-detail.component.scss'
})
export class AiAssessmentDetailComponent
implements OnInit {

  assessment: any;

  constructor(
    private aiAssessmentService:
    AiAssessmentService
  ) {}

  ngOnInit(): void {

    this.aiAssessmentService
      .getAssessment()
      .subscribe(data => {

        this.assessment = data;

      });
  }

}