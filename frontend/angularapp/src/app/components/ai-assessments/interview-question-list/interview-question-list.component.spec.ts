import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InterviewQuestionList } from './interview-question-list.component';

describe('InterviewQuestionList', () => {
  let component: InterviewQuestionList;
  let fixture: ComponentFixture<InterviewQuestionList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InterviewQuestionList],
    }).compileComponents();

    fixture = TestBed.createComponent(InterviewQuestionList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
