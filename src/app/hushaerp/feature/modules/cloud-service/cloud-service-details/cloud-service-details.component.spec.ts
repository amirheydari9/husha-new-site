import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CloudServiceDetailsComponent } from './cloud-service-details.component';

describe('CloudServiceDetailsComponent', () => {
  let component: CloudServiceDetailsComponent;
  let fixture: ComponentFixture<CloudServiceDetailsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CloudServiceDetailsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CloudServiceDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
