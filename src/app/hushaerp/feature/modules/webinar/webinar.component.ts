import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
// import { SEO } from 'src/app/public/seo';
// import { Seo } from 'src/app/shared/model/seo.model';
// import { MetaTagService } from 'src/app/shared/service/meta-tag.service';
// import { environment } from 'src/environments/environment';
import { WebinarService } from '../../services/webinar.service';
import { ResWebinar } from '../../models/res-webinar.model';
import { WebinarStatusEnum } from '../../enum/webinar-status.enum';
import {environment} from '../../../../../environments/environment';
import {MetaTagService} from '../../../../shared/service/meta-tag.service';
import {SEO} from '../../../../public/seo';
import {Seo} from '../../../../shared/model/seo.model';

@Component({
    selector: 'app-webinar',
    templateUrl: './webinar.component.html',
    styleUrls: ['./webinar.component.scss'],
    standalone: false
})
export class WebinarComponent implements OnInit {

  webinars: ResWebinar[];
  //  [
  //   { id: 1, title: 'وبینار افتتاحیه هوشا', startDate: '25 بهمن 1399', teacher: 'محمدی', status: 0 },
  //   { id: 2, title: 'وبینار افتتاحیه هوشا', startDate: '25 بهمن 1399', teacher: 'محمدی', status: 1 },
  //   { id: 3, title: 'وبینار افتتاحیه هوشا', startDate: '25 بهمن 1399', teacher: 'محمدی', status: 2 },
  //   { id: 4, title: 'وبینار افتتاحیه هوشا', startDate: '25 بهمن 1399', teacher: 'محمدی', status: 3 },
  // ];
  btnTitle = [
    'به زودی',
    'ورود به وبینار',
    'نمایش وبینار',
  ]
  get WebinarStatusEnum(){
    return WebinarStatusEnum;
  }
  imageCdnUrl = environment.CDN;
  cdnUrl = environment.CDN + 'svg/';
  config = {
    currentPage: 1,
    itemsPerPage: 6,
    totalItems: 0
  };
  serviceId: number;

  constructor(private webinarService: WebinarService, private activatedRoute: ActivatedRoute,
    private router: Router, private metaTagService: MetaTagService) {
    this.seo();
  }

  ngOnInit(): void {
    this.serviceId = this.activatedRoute.snapshot.queryParams['serviceId'];
    this.getData(this.config.currentPage, this.config.itemsPerPage);
  }
  pageChange(newPage: number) {
    this.router.navigate(['/webinar'],
      { queryParams: { page: newPage, size: this.config.itemsPerPage } });
    this.getData(newPage, this.config.itemsPerPage);
  }
  getData(pages: number, sizes: number): void {
    this.webinarService.getAll(pages - 1, sizes).subscribe((resp) => {
      this.webinars = resp.body.response;
      this.config.totalItems = resp.headers.get('x-total-count');
    });
  }
  seeGuideline(id: number) {
    this.router.navigate(['/webinar', id]);
  }
  private seo(): void {
    const seo: Seo = SEO.webinar;
    this.metaTagService.setTitle(seo.title);
    this.metaTagService.setDescription(seo.description);
    this.metaTagService.setCanonicalURL(seo.canonical);
  }
}
