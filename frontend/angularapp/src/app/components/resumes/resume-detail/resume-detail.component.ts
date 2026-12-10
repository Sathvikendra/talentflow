import { Component } from '@angular/core';

@Component({
  selector: 'app-resume-detail',
  standalone: false,
  styleUrl: './resume-detail.component.scss',
  templateUrl: './resume-detail.component.html',
})
export class ResumeDetail { 
  resume: any;

  ngOnInit(): void {

    // Replace later with backend API call

    this.resume = {

      id: 1,

      candidateName: 'Rahul Sharma',

      originalFileName: 'Rahul_Resume.pdf',

      contentType: 'application/pdf',

      fileSizeBytes: 254870,

      parsingStatus: 'COMPLETED',

      uploadedAt: '2026-10-25',

      extractedText:
        'Java Spring Boot Microservices AWS Docker Kubernetes'

    };

  }
}
