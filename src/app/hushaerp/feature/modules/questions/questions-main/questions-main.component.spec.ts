import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { QuestionsMainComponent } from './questions-main.component';

describe('QuestionsMainComponent', () => {
  let component: QuestionsMainComponent;
  let fixture: ComponentFixture<QuestionsMainComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ QuestionsMainComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(QuestionsMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
