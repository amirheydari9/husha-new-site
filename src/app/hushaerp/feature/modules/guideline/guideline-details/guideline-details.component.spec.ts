import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuidelineDetailsComponent } from './guideline-details.component';

describe('GuidelineDetailsComponent', () => {
  let component: GuidelineDetailsComponent;
  let fixture: ComponentFixture<GuidelineDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GuidelineDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GuidelineDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
