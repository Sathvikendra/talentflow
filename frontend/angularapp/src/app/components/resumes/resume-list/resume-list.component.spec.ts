import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ResumeList } from './resume-list.component';

describe('ResumeList', () => {
  let component: ResumeList;
  let fixture: ComponentFixture<ResumeList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ResumeList],
    }).compileComponents();

    fixture = TestBed.createComponent(ResumeList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
