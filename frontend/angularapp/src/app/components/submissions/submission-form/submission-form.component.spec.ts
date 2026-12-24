import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SubmissionForm } from './submission-form.component';

describe('SubmissionForm', () => {
  let component: SubmissionForm;
  let fixture: ComponentFixture<SubmissionForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SubmissionForm],
    }).compileComponents();

    fixture = TestBed.createComponent(SubmissionForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
