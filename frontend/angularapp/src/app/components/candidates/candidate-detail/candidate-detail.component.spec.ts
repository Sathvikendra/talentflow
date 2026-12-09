import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CandidateDetail } from './candidate-detail.component';

describe('CandidateDetail', () => {
  let component: CandidateDetail;
  let fixture: ComponentFixture<CandidateDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CandidateDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(CandidateDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
