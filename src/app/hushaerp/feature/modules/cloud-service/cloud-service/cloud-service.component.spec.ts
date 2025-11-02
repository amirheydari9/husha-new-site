import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CloudServiceComponent } from './cloud-service.component';

describe('CloudServiceComponent', () => {
  let component: CloudServiceComponent;
  let fixture: ComponentFixture<CloudServiceComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CloudServiceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CloudServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
