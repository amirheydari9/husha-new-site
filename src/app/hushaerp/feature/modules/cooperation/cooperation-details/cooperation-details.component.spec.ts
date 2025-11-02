import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CooperationDetailsComponent } from './cooperation-details.component';

describe('CooperationDetailsComponent', () => {
  let component: CooperationDetailsComponent;
  let fixture: ComponentFixture<CooperationDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CooperationDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CooperationDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
