import { Component } from '@angular/core';

@Component({
  selector: 'app-assessment-history',
  standalone: false,
  styleUrl: './assessment-history.component.scss',
  templateUrl: './assessment-history.component.html',
})
export class AssessmentHistory {


   history: any[] = [];

  ngOnInit(): void {

    this.history = [

      {
        date: '2026-10-20',
        status: 'COMPLETED',
        score: 82
      },

      {
        date: '2026-10-15',
        status: 'COMPLETED',
        score: 78
      },

      {
        date: '2026-10-10',
        status: 'PENDING',
        score: '-'
      }

    ];

  }

}
