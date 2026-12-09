import { TestBed } from '@angular/core/testing';
import { AiAssessment } from './ai-assessment.service';

describe('AiAssessment', () => {
  let service: AiAssessment;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AiAssessment);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
