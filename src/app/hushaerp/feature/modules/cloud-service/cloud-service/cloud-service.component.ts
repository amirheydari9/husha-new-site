import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ServiceType} from '../../../models/serviceType';
import {Subscription} from 'rxjs';
import { Service } from '../../../models/service';

@Component({
    selector: 'jhi-cloud-service',
    templateUrl: './cloud-service.component.html',
    styleUrls: ['./cloud-service.component.scss'],
    standalone: false
})
export class CloudServiceComponent implements OnInit , OnDestroy {
 @Input() productDataInput!: Service;
 @Output() clickEvent = new EventEmitter<any>();
 @Input() categoryInput!: string;
 @Input() rightDirection!: boolean;
  sub1!: Subscription;
  constructor() {

  }

  ngOnInit(): void {}

  open(id: number) {
    this.clickEvent.emit(id);
  }

  ngOnDestroy() {
      this.sub1?.unsubscribe();
  }
}
