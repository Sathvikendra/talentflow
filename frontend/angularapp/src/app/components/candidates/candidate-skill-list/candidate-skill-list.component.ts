import { Component, OnInit } from '@angular/core';

import { CandidateSkillService }
from '../../../services/candidate-skill.service';

@Component({
  selector: 'app-candidate-skill-list',
  standalone: false,
  templateUrl:
  './candidate-skill-list.component.html',
  styleUrl:
  './candidate-skill-list.component.scss'
})
export class CandidateSkillListComponent
implements OnInit {

  candidateSkills: any[] = [];

  constructor(
    private candidateSkillService:
    CandidateSkillService
  ) {}

  ngOnInit(): void {

    this.candidateSkillService
      .getAllCandidateSkills()
      .subscribe(data => {

        this.candidateSkills = data;

      });

  }
}