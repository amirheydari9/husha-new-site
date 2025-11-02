import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import {environment} from '../../../../../../environments/environment';
import {DirectionService} from '../../../services/direction.service';
// import $ from 'jquery';
@Component({
    selector: 'app-login-main',
    templateUrl: './login-main.component.html',
    styleUrls: ['./login-main.component.scss'],
    standalone: false
})
export class LoginMainComponent implements OnInit, OnDestroy {
  cdnUrl = environment.CDN + 'svg/';
  imageCdnUrl = environment.CDN + '/images/';
  loading = false;
  returnUrl: string;
  password: string;
  rightDirection: boolean;
  subs: Subscription;
  constructor(
    private directionService: DirectionService
  ) {

    this.subs = this.directionService.currentDirection.subscribe(dir => {
      this.rightDirection = dir !== 'ltr';
    });
  }
  ngOnInit(): void {

  }
  ngOnDestroy() {
    this.subs?.unsubscribe();
  }
  ngAfterViewInit(): void {
  }
}
