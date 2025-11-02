import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecondBackgroundComponent } from './second-background.component';

describe('SecondBackgroundComponent', () => {
  let component: SecondBackgroundComponent;
  let fixture: ComponentFixture<SecondBackgroundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SecondBackgroundComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SecondBackgroundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
