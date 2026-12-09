import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { CandidateService } from '../../../services/candidate.service';

@Component({
  selector: 'app-candidate-detail',
  standalone: false,
  templateUrl: './candidate-detail.component.html',
  styleUrl: './candidate-detail.component.scss'
})
export class CandidateDetailComponent implements OnInit {

  candidate: any;

  constructor(
    private route: ActivatedRoute,
    private candidateService: CandidateService
  ) {}

  ngOnInit(): void {

    const id =
      Number(
        this.route.snapshot.paramMap.get('id')
      );

    this.candidateService
      .getCandidateById(id)
      .subscribe(data => {

        this.candidate = data;

      });
  }
}