import { Component } from '@angular/core';

@Component({
  selector: 'app-skill-evidence-list',
  standalone: false,
  styleUrl: './skill-evidence-list.component.scss',
  templateUrl: './skill-evidence-list.component.html',
})
export class SkillEvidenceList {

   evidences: any[] = [];

  ngOnInit(): void {

    this.evidences = [

      {
        skill: 'Java',
        evidence:
          'Found Java development experience in resume',
        confidence: 'HIGH'
      },

      {
        skill: 'Spring Boot',
        evidence:
          'Multiple Spring Boot projects identified',
        confidence: 'HIGH'
      },

      {
        skill: 'AWS',
        evidence:
          'Mentioned AWS deployment experience',
        confidence: 'MEDIUM'
      }

    ];

  }

}
