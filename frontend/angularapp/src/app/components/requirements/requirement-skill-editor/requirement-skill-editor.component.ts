import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

import {
  FormArray,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import { Skill } from '../../../models/skill.model';
import { SkillImportance } from '../../../models/requirement-skill.model';

export interface RequirementSkillSelection {
  skillId: number;
  importance: SkillImportance;
  minimumYears: number | null;
}

@Component({
  selector: 'app-requirement-skill-editor',
  standalone: false,
  styleUrl: './requirement-skill-editor.component.scss',
  templateUrl: './requirement-skill-editor.component.html'
})
export class RequirementSkillEditor {

  @Input() availableSkills: Skill[] = [];

  @Output() skillsChanged =
    new EventEmitter<RequirementSkillSelection[]>();

  skillForm: FormGroup;

  constructor(private readonly fb: FormBuilder) {
    this.skillForm = this.fb.group({
      skills: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this.addSkill();
  }

  get skills(): FormArray {
    return this.skillForm.get('skills') as FormArray;
  }

  createSkillGroup(): FormGroup {
    return this.fb.group({
      skillId: [null, Validators.required],
      importance: ['REQUIRED', Validators.required],
      minimumYears: [null, Validators.min(0)]
    });
  }

  addSkill(): void {
    this.skills.push(this.createSkillGroup());
    this.emitSkills();
  }

  removeSkill(index: number): void {
    this.skills.removeAt(index);
    this.emitSkills();
  }

  emitSkills(): void {
    const selections: RequirementSkillSelection[] =
      this.skills.controls
        .filter(control => control.valid)
        .map(control => {
          const value = control.getRawValue();

          return {
            skillId: Number(value.skillId),
            importance: value.importance as SkillImportance,
            minimumYears:
              value.minimumYears === null || value.minimumYears === ''
                ? null
                : Number(value.minimumYears)
          };
        });

    this.skillsChanged.emit(selections);
  }

  onSkillChange(): void {
    this.emitSkills();
  }
}
