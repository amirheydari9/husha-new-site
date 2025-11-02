import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CloudServiceDetailsMainComponent } from './cloud-service-details-main.component';

describe('CloudServiceDetailsMainComponent', () => {
  let component: CloudServiceDetailsMainComponent;
  let fixture: ComponentFixture<CloudServiceDetailsMainComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CloudServiceDetailsMainComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CloudServiceDetailsMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
