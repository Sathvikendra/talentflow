import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AiAssessmentService {

  getAssessment(): Observable<any> {

    return of({

      id: 1,

      candidateId: 1,

      matchScore: 82,

      summary:
        'Strong Java and Spring Boot skills.',

      status: 'COMPLETED'

    });
  }
}