import { Component, OnDestroy, OnInit } from '@angular/core';
import { ShopingCardService } from '../../../services/shoping-card.service';
import { Router } from '@angular/router';
import { SweetAlert2Service } from '../../../services/sweet-alert2.service';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import {MetaTagService} from '../../../../../shared/service/meta-tag.service';
import {Seo} from '../../../../../shared/model/seo.model';
import {SEO} from '../../../../../public/seo';
// import { MetaTagService } from 'src/app/shared/service/meta-tag.service';
// import { Seo } from 'src/app/shared/model/seo.model';
// import { SEO } from 'src/app/public/seo';

@Component({
    selector: 'jhi-basket-main',
    templateUrl: './basket-main.component.html',
    styleUrls: ['./basket-main.component.scss'],
    standalone: false
})
export class BasketMainComponent implements OnInit, OnDestroy {
  public shopList:any;
  message: any;
  total = 0;
  numberOfShopList: number;
  counter = 0;
  subs1: Subscription;
  subs2: Subscription;
  constructor(private shopingCartService: ShopingCardService, private router: Router, private sweetAlert: SweetAlert2Service,
    private metaTagService: MetaTagService,
    private translateService: TranslateService) {
    this.seo();
  }

  ngOnInit(): void {
    this.getMessages();
    this.subs1 = this.translateService.onLangChange.subscribe(() => {
      this.getMessages();
    });
    const data = this.shopingCartService.getServices();
    this.shopList = data;
    this.totalPrice();
    this.shopingCartService.emitMessageNumber(this.shopList.length);
    this.numberOfShopList = this.shopList.length;
  }

  getMessages() {
    this.subs2 = this.translateService.get('modules.messages').subscribe(res => this.message = res);
  }

  totalPrice() {
    this.total = 0;
    for (let i = 0; i < this.shopList.length; i++) {
      this.total += (this.shopList[i].totalPrice);
    }
  }

  deleteService(id: any) {
    this.sweetAlert.customAlert({
      text: this.message.areYouSure,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: this.message.yesButton,
      cancelButtonText: this.message.noButton,
    }).then(result => {
      if (result.value) {
        for (let i = 0; i < this.shopList.length; i++) {
          if (this.shopList[i].id === id) {
            this.shopList.splice(i, 1);
          }
        }
        this.totalPrice();
      }
    });
    // const dialog = this.dialog.open(PopUpComponent, {data: id});
    // dialog.afterClosed().subscribe(result => {
    //   if (result) {
    //     for (let i = 0; i < this.datalist.length; i++) {
    //       if (this.datalist[i].id === id) {
    //         this.datalist.splice(i, 1);
    //       }
    //     }
    //     this.totalPrice();
    //   }
    // });
  }

  goToService(dataInput: any) {
    this.router.navigate(['/services/', dataInput.id]);
  }

  shop() {
    // console.log(this.total);
  }
  ngOnDestroy() {
    this.subs1?.unsubscribe();
    this.subs2?.unsubscribe();
  }
  private seo(): void {
    const seo: Seo = SEO.basket;
    this.metaTagService.setTitle(seo.title);
    this.metaTagService.setDescription(seo.description);
    this.metaTagService.setCanonicalURL(seo.canonical);
  }
}
