import { Component, OnInit }
from '@angular/core';

import { CommonModule }
from '@angular/common';

import { ResumeService }
from '../../../services/resume.service';

import { ResumeDocument }
from '../../../models/resume-document.model';

@Component({
  selector: 'app-resume-list',
  standalone: false,
  templateUrl:
    './resume-list.component.html',
  styleUrl:
    './resume-list.component.scss'
})
export class ResumeListComponent
implements OnInit {

  resumes: ResumeDocument[] = [];

  constructor(
    private resumeService: ResumeService
  ) {}

  ngOnInit(): void {

    this.resumeService
      .getAllResumes()
      .subscribe(data => {

        this.resumes = data;

      });

  }

}