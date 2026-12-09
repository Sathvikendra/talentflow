import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CandidateSkillList } from './candidate-skill-list.component';

describe('CandidateSkillList', () => {
  let component: CandidateSkillList;
  let fixture: ComponentFixture<CandidateSkillList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CandidateSkillList],
    }).compileComponents();

    fixture = TestBed.createComponent(CandidateSkillList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
