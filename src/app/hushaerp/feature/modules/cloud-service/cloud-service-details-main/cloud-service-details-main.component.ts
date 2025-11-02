import {Component, OnDestroy, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {SweetAlert2Service} from '../../../services/sweet-alert2.service';
import {TranslateService} from '@ngx-translate/core';
import {Base} from '../../../models/base';
import {DirectionService} from '../../../services/direction.service';
import {ShopingCardService} from '../../../services/shoping-card.service';
import {LanguageService } from 'src/app/hushaerp/feature/services/language.service';
import {ServiceType} from '../../../models/serviceType';
import {ServiceService} from '../../../services/service.service';
import {Subscription} from 'rxjs';

@Component({
    selector: 'jhi-cloud-service-details-main',
    templateUrl: './cloud-service-details-main.component.html',
    styleUrls: ['./cloud-service-details-main.component.scss'],
    standalone: false
})
export class CloudServiceDetailsMainComponent implements OnInit , OnDestroy {
  id: any;
  cateId: any;
  // products!: ServiceType;
  products!: any;
  sweetAlertData!: Base;
  rightDirection!: boolean;
  subs1!: Subscription;
  subs2!: Subscription;
  subs3!: Subscription;
  subs4!: Subscription;
  subs5!: Subscription;
  constructor(private route: ActivatedRoute , private productService: ServiceService,
              private sweetAlert: SweetAlert2Service , private languageService: LanguageService,
              private translateService: TranslateService,
              private directionService: DirectionService,
              private router: Router,
              private shopingCartService: ShopingCardService) {

  }
  ngOnInit(): void {
   this.subs1 = this.route.paramMap.subscribe((data: any) => {
      this.id = data.params.id;
      this.getEachProduction(this.id);
    });
   this.getMessages();
   this.subs2 =  this.translateService.onLangChange.subscribe(() => {
      this.getMessages();
    });
   this.getDirection();
  }

  getEachProduction(id:number): void {
     this.subs3 = this.productService.showId(id).subscribe(data => {
       this.products = data.response;
     });

  }

  getMessages() {
  this.subs4 =  this.translateService.get('modules.sweetAlert').subscribe(data => this.sweetAlertData = data);
  }

  getDirection() {
    this.subs5 = this.directionService.currentDirection.subscribe(dir => {
      this.rightDirection = dir !== 'ltr';
    });
  }

  submitButton($event:any) {
    this.sweetAlert.customAlert({
      showCancelButton: true,
      confirmButtonText: this.sweetAlertData.confirmButton,
      cancelButtonText: this.sweetAlertData.cancelButton,
      html:
        '<div class="d-flex flex-column">' +
        '  <div class="dataSweet p-2"> ' + this.sweetAlertData.serviceName  + '<span>' + $event.title + '</span> </div>' +
        '  <div class="dataSweet p-2"> ' + this.sweetAlertData.serviceMonth + '<span>' + $event.month + '</span> </div>' +
        '  <div class="dataSweet p-2"> ' + this.sweetAlertData.totalPrice + '<span>' + $event.totalPrice + ' ' + this.sweetAlertData.arz +
        '</span> </div>' +
        '</div>'
  }).then((result:any) => {
        if (result.value) {
          this.shopingCartService.AddService($event);
          this.sweetAlert.customAlert({
            icon: 'success',
            text: this.sweetAlertData.textMessageSuccess,
            confirmButtonText: this.sweetAlertData.defaultConfirmButton,
          }).catch(() =>
            this.sweetAlert.customAlert({
              icon: 'error',
              text: this.sweetAlertData.textMessageError,
              confirmButtonText: this.sweetAlertData.defaultConfirmButton,
            }));
        }
    });
    }

  backToService() {
    this.router.navigate(['/services'] );
  }

  ngOnDestroy() {
    this.subs1?.unsubscribe();
    this.subs2?.unsubscribe();
    this.subs3?.unsubscribe();
    this.subs4?.unsubscribe();
    this.subs5?.unsubscribe();
  }
}
