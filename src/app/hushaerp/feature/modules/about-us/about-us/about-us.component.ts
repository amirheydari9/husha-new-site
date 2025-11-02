import { Component, OnDestroy, OnInit } from '@angular/core';
import { Observable, Subscription } from 'rxjs';
import { DirectionService } from '../../../services/direction.service';
import { HttpClient } from '@angular/common/http';
import {environment} from '../../../../../../environments/environment';
import {MetaTagService} from '../../../../../shared/service/meta-tag.service';
import {Seo} from '../../../../../shared/model/seo.model';
import {SEO} from '../../../../../public/seo';
// import { Seo } from 'src/app/shared/model/seo.model';
// import { MetaTagService } from 'src/app/shared/service/meta-tag.service';
// import { SEO } from 'src/app/public/seo';
// import { environment } from 'src/environments/environment';
interface Data {
  title: string;
  desc: string;
  icon: string;
}
interface Personnel {
  name: string;
  work: string;
  image: string;
  order: number;
}
@Component({
    selector: 'jhi-about-us',
    templateUrl: './about-us.component.html',
    styleUrls: ['./about-us.component.scss'],
    standalone: false
})
export class AboutUsComponent implements OnInit, OnDestroy {
  cdnUrl = `${environment.CDN}aboutus/`;
  cdnUrlSvg = `${environment.CDN}svg/`;
  cdnUrlPng = `${environment.CDN}png/`;
  subs2!: Subscription;
  rightDirection!: boolean;
  productData!: Data[];
  approachData!: Data[];
  personnelData!: Personnel[];
  avatar = 'https://husha.s3.ir-thr-at1.arvanstorage.com/images/personnel/avatar.png';
  cardClass = 'col-11 col-md-5 col-lg-3 m-2 bg-white pt-5'
  constructor(private directionService: DirectionService, private httpClient: HttpClient,
    private metaTagService: MetaTagService
  ) {
    this.seo();
  }

  ngOnInit(): void {
    this.getDirection();
    // this.getProduct().subscribe(resp => {
    //   this.productData = resp;
    // });
    this.getPersonnel().subscribe(resp => {
      this.personnelData = resp;
    });
    this.getApproach().subscribe(resp => {
      this.approachData = resp;
    });
  }

  getDirection() {
    this.subs2 = this.directionService.currentDirection.subscribe(dir => {
      this.rightDirection = dir !== 'ltr';
    });
  }

  ngOnDestroy() {
    this.subs2?.unsubscribe();
  }
  public getProduct(): Observable<any> {
    return this.httpClient.get('./assets/data/product.json');
  }
  public getApproach(): Observable<any> {
    return this.httpClient.get('./assets/data/approach.json');
  }
  public getPersonnel(): Observable<any> {
    return this.httpClient.get('./assets/data/personnel.json');
  }
  public getLogo(image: string): string {
    return environment.CDN + '/images/personnel/' + image;
  }
  private seo(): void {
    const seo: Seo = SEO.about;
    this.metaTagService.setTitle(seo.title);
    this.metaTagService.setDescription(seo.description);
    this.metaTagService.setCanonicalURL(seo.canonical);
  }
}
