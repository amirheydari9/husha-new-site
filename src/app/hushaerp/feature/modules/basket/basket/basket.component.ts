import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { DirectionService } from '../../../services/direction.service';
import { Shop } from '../../../models/shop.';
import { Subscription } from 'rxjs';
import {environment} from '../../../../../../environments/environment';

@Component({
    selector: 'jhi-basket',
    templateUrl: './basket.component.html',
    styleUrls: ['./basket.component.scss'],
    standalone: false
})
export class BasketComponent implements OnInit, OnDestroy {
  imageCdnUrl = environment.CDN + '/images/';
  @Input() basketInfo: Shop[];
  @Input() total:any;
  @Input() isLoadingTrue:any;
  @Input() count:any;
  @Output() public DeleteItem = new EventEmitter<any>();
  @Output() public viewItem = new EventEmitter<any>();
  @Output() public FinalPrice = new EventEmitter<any>();
  rightDirection: boolean;
  subs1: Subscription;
  constructor(private directionService: DirectionService) {
    this.subs1 = this.directionService.currentDirection.subscribe(dir => {
      this.rightDirection = dir !== 'ltr';
    });
  }

  ngOnInit(): void {
  }

  deleteService(data:any) {
    this.DeleteItem.emit(data);
  }

  gotoBasket(data:any) {
    this.viewItem.emit(data);
  }

  shopService() {
    this.FinalPrice.emit();
  }

  ngOnDestroy() {
    this.subs1?.unsubscribe();
  }
}
