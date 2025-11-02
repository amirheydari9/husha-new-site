import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BackgeroundSiteComponent } from './backgeround-site.component';

describe('BackgeroundSiteComponent', () => {
  let component: BackgeroundSiteComponent;
  let fixture: ComponentFixture<BackgeroundSiteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BackgeroundSiteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BackgeroundSiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
