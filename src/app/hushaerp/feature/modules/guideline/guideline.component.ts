import { Component, OnInit } from '@angular/core';
import { ResGuideline } from '../../models/res-guideline.model';
import { GuidelinesService } from '../../services/guidelines.service';
// import { environment } from 'src/environments/environment';
import { ActivatedRoute, Router } from '@angular/router';
import {environment} from '../../../../../environments/environment';
import {MetaTagService} from '../../../../shared/service/meta-tag.service';
import {SEO} from '../../../../public/seo';
import {Seo} from '../../../../shared/model/seo.model';
// import { Seo } from 'src/app/shared/model/seo.model';
// import { MetaTagService } from 'src/app/shared/service/meta-tag.service';
// import { SEO } from 'src/app/public/seo';

@Component({
    selector: 'app-guideline',
    templateUrl: './guideline.component.html',
    styleUrls: ['./guideline.component.scss'],
    standalone: false
})
export class GuidelineComponent implements OnInit {
  guideline: ResGuideline[];
  imageCdnUrl = environment.CDN;
  cdnUrl = environment.CDN + 'svg/';
  config = {
    currentPage: 1,
    itemsPerPage: 6,
    totalItems: 0
  };
  serviceId: number;

  constructor(private guidelinesService: GuidelinesService, private activatedRoute: ActivatedRoute,
    private router: Router, private metaTagService: MetaTagService) {
    this.seo();
  }

  ngOnInit(): void {
    this.serviceId = this.activatedRoute.snapshot.queryParams['serviceId'];
    this.getData(this.config.currentPage, this.config.itemsPerPage);
  }
  pageChange(newPage: number) {
    this.router.navigate(['/guideline'],
      { queryParams: { page: newPage, size: this.config.itemsPerPage } });
    this.getData(newPage, this.config.itemsPerPage);
  }
  getData(pages: number, sizes: number): void {
    this.guidelinesService.showAllGuidelines(pages - 1, sizes, this.serviceId).subscribe((resp) => {
      this.guideline = resp.body.response;
      this.config.totalItems = resp.headers.get('x-total-count');
    });
  }
  seeGuideline(id: number) {
    this.router.navigate(['/guideline', id]);
  }
  private seo(): void {
    const seo: Seo = SEO.guideline;
    this.metaTagService.setTitle(seo.title);
    this.metaTagService.setDescription(seo.description);
    this.metaTagService.setCanonicalURL(seo.canonical);
  }
}
