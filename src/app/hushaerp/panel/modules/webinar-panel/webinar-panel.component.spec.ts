import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WebinarPanelComponent } from './webinar-panel.component';

describe('WebinarPanelComponent', () => {
  let component: WebinarPanelComponent;
  let fixture: ComponentFixture<WebinarPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WebinarPanelComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WebinarPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
