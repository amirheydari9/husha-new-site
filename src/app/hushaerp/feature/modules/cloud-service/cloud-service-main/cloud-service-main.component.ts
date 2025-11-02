import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ServiceService } from '../../../services/service.service';
import { Subscription } from 'rxjs';
import { DirectionService } from '../../../services/direction.service';
// import { MetaTagService } from 'src/app/shared/service/meta-tag.service';
// import { Seo } from 'src/app/shared/model/seo.model';
// import { SEO } from 'src/app/public/seo';
// import { environment } from 'src/environments/environment';
import { IResponse } from '../../../models/response.model';
import { FilterOptService } from '../../../models/filter-opt-service.model';
import {environment} from '../../../../../../environments/environment';
import {MetaTagService} from '../../../../../shared/service/meta-tag.service';
import {Seo} from '../../../../../shared/model/seo.model';
import {SEO} from '../../../../../public/seo';
@Component({
    selector: 'jhi-cloud-service-main',
    templateUrl: './cloud-service-main.component.html',
    styleUrls: ['./cloud-service-main.component.scss'],
    standalone: false
})
export class CloudServiceMainComponent implements OnInit, OnDestroy {
  cdnUrl = environment.CDN + 'svg/';
  rightDirection: boolean = false;
  subs1: Subscription = new Subscription;
  subs2: Subscription = new Subscription;
  subs3: Subscription = new Subscription;
  subs4: Subscription = new Subscription;
  subs5: Subscription = new Subscription;
  subs6: Subscription = new Subscription;
  selected: any = 0;
  showType: boolean = false;
  showCategory: boolean = false;
  serviceByType: FilterOptService[];
  serviceByCategory: FilterOptService[];
  constructor(
    private service: ServiceService,
    private directionService: DirectionService,
    private metaTagService: MetaTagService,
    private router: Router) {
    this.seo();
  }
  ngOnInit(): void {
    this.showType = true;
    this.getDirection();
    this.getAllServiceSummeryByType();
    this.getAllServiceSummeryByCategory();
  }
  getAllServiceSummeryByCategory() {
    this.service.getAllServiceSummeryByCategory().subscribe((resp: IResponse) => {
      this.serviceByCategory = resp.response;
    })
  }
  getAllServiceSummeryByType() {
    this.service.getAllServiceSummeryByType().subscribe((resp: IResponse) => {
      this.serviceByType = resp.response;
    })
  }
  getDirection() {
    this.subs4 = this.directionService.currentDirection.subscribe(dir => {
      this.rightDirection = dir !== 'ltr';
    });
  }
  open($event: any) {
    this.router.navigate(['services', $event]);
  }
  ngOnDestroy() {
    this.subs2?.unsubscribe();
    this.subs3?.unsubscribe();
    this.subs4?.unsubscribe();
  }
  ShowTypeList() {
    this.showCategory = false;
    this.showType = true;
  }
  ShowCategoryList() {
    this.showType = false;
    this.showCategory = true;
  }
  private seo(): void {
    const seo: Seo = SEO.services;
    this.metaTagService.setTitle(seo.title);
    this.metaTagService.setDescription(seo.description);
    this.metaTagService.setCanonicalURL(seo.canonical);
  }
}
