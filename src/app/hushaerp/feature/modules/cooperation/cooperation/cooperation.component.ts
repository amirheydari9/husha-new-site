import {Component, OnDestroy, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {Subscription} from 'rxjs';
import {CooperationDetails} from './cooperationDetails';
import {Router} from '@angular/router';
import {SweetAlert2Service} from '../../../services/sweet-alert2.service';
import {Base} from '../../../models/base';
import {DirectionService} from '../../../services/direction.service';
import {environment} from '../../../../../../environments/environment';
import {TokenService} from '../../../../../core/auth/token.service';

@Component({
    selector: 'app-cooperation',
    templateUrl: './cooperation.component.html',
    styleUrls: ['./cooperation.component.scss'],
    standalone: false
})
export class CooperationComponent implements OnInit  , OnDestroy{
  cdnUrl = environment.CDN + 'svg/';
  imageCdnUrl = environment.CDN;
  cooData: CooperationDetails[];
  subs1: Subscription;
  subs2: Subscription;
  subs3: Subscription;
  rightDirection: boolean;
  sweetAlertData: Base;
  constructor(private translate: TranslateService ,
              private direction: DirectionService,
              private sweetAlert: SweetAlert2Service,
              private tokenService: TokenService,
              private router: Router) { }

  ngOnInit(): void {
    this.getDirection();
    this.getCooCards();
    this.getMessages();
    this.subs1 = this.translate.onLangChange.subscribe(() => {
      this.getCooCards();
      this.getMessages();
    });
  }

  getDirection() {
    this.subs2 = this.direction.currentDirection.subscribe(dir => {
      this.rightDirection = dir !== 'ltr';
    });
  }


  getCooCards() {
    this.subs2 = this.translate.get('modules.cooperation.cooperationCard').subscribe(data => {
      this.cooData = [...data];
    });
  }

  isAuthenticated() {
    return this.tokenService.getToken();
  }

  getMessages() {
    this.subs3 =  this.translate.get('modules.sweetAlert.loginUser').subscribe(data => this.sweetAlertData = data);
  }

  ngOnDestroy(){
    this.subs1?.unsubscribe();
    this.subs2?.unsubscribe();
    this.subs3?.unsubscribe();
  }

  cooperation(id: number) {
    if (this.isAuthenticated()){
      this.router.navigate(['/cooperation', id]);
    }else{
      this.sweetAlert.customAlert({
        title: this.sweetAlertData.title,
        text: this.sweetAlertData.text,
        icon: 'warning',
        showCancelButton: false,
        confirmButtonText: this.sweetAlertData.confirmButton,
      }).then(result => {
        if (result.value) {
          this.router.navigate(['/signin']);

        }
      });
    }
  }
}
