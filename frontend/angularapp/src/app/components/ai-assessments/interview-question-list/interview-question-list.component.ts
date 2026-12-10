import { Component } from '@angular/core';

@Component({
  selector: 'app-interview-question-list',
  standalone: false,
  styleUrl: './interview-question-list.component.scss',
  templateUrl: './interview-question-list.component.html',
})
export class InterviewQuestionList {


   questions: any[] = [];

  ngOnInit(): void {

    this.questions = [

      {
        skill: 'Java',
        question:
          'Explain the difference between HashMap and ConcurrentHashMap.'
      },

      {
        skill: 'Spring Boot',
        question:
          'What is dependency injection and how is it implemented in Spring?'
      },

      {
        skill: 'Microservices',
        question:
          'How would you handle communication between microservices?'
      },

      {
        skill: 'AWS',
        question:
          'Which AWS services have you used in your projects?'
      }

    ];

  }
}
