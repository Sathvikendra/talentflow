import { TestBed } from '@angular/core/testing';
import { RequirementSkill } from './requirement-skill.service';

describe('RequirementSkill', () => {
  let service: RequirementSkill;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RequirementSkill);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
