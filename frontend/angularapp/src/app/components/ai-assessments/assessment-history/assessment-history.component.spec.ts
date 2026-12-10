import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AssessmentHistory } from './assessment-history.component';

describe('AssessmentHistory', () => {
  let component: AssessmentHistory;
  let fixture: ComponentFixture<AssessmentHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AssessmentHistory],
    }).compileComponents();

    fixture = TestBed.createComponent(AssessmentHistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
