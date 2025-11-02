import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuidelinePanelComponent } from './guideline-panel.component';

describe('GuidelinePanelComponent', () => {
  let component: GuidelinePanelComponent;
  let fixture: ComponentFixture<GuidelinePanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GuidelinePanelComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GuidelinePanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
