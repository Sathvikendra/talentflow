import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkillEvidenceList } from './skill-evidence-list.component';

describe('SkillEvidenceList', () => {
  let component: SkillEvidenceList;
  let fixture: ComponentFixture<SkillEvidenceList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SkillEvidenceList],
    }).compileComponents();

    fixture = TestBed.createComponent(SkillEvidenceList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
