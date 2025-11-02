import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CooperationMainComponent } from './cooperation-main.component';

describe('CooperationMainComponent', () => {
  let component: CooperationMainComponent;
  let fixture: ComponentFixture<CooperationMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CooperationMainComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CooperationMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
