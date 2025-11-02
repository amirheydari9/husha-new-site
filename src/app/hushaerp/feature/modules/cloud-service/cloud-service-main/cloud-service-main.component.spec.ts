import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CloudServiceMainComponent } from './cloud-service-main.component';

describe('CloudServiceMainComponent', () => {
  let component: CloudServiceMainComponent;
  let fixture: ComponentFixture<CloudServiceMainComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CloudServiceMainComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CloudServiceMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
