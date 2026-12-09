import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AiAssessmentDetail } from './ai-assessment-detail.component';

describe('AiAssessmentDetail', () => {
  let component: AiAssessmentDetail;
  let fixture: ComponentFixture<AiAssessmentDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AiAssessmentDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(AiAssessmentDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
