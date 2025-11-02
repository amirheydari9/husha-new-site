import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Blog } from '../../../models/blog';
import { BlogService } from '../../../services/blog.service';
import { Subscription } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
import {TranslationService} from '../../../../../shared/service/translation.service';
import {MetaTagService} from '../../../../../shared/service/meta-tag.service';
import {Seo} from '../../../../../shared/model/seo.model';
import {SEO} from '../../../../../public/seo';
// import { Seo } from 'src/app/shared/model/seo.model';
// import { TranslationService } from 'src/app/shared/service/translation.service';
// import { MetaTagService } from 'src/app/shared/service/meta-tag.service';
// import { SEO } from 'src/app/public/seo';

@Component({
    selector: 'jhi-blog-main',
    templateUrl: './blog-main.component.html',
    styleUrls: ['./blog-main.component.scss'],
    standalone: false
})
export class BlogMainComponent implements OnInit, OnDestroy {
  blog!: Blog[];
  id!: number;
  show = false;
  config: any;
  subs1!: Subscription;
  subs2: Subscription;
  constructor(private router: Router, private blogService: BlogService, private route: ActivatedRoute,
    private translationservice: TranslationService, private metaTagService: MetaTagService,
    private translateservice: TranslateService) {
    this.seo();
    this.config = {
      currentPage: 1,
      itemsPerPage: 6,
      totalItems: 0
    };
    this.subs2 = route.queryParams.subscribe(
      params => {
        this.config.currentPage = params['page'] ? params['page'] : 1;
        this.config.itemsPerPage = params['size'] ? params['size'] : this.config.itemsPerPage;
      });
  }

  ngOnInit(): void {
    this.getBlog(this.config.currentPage, this.config.itemsPerPage);

  }

  pageChange(newPage: number) {
    this.router.navigate(['/blog'],
      { queryParams: { page: newPage, size: this.config.itemsPerPage } });
    this.getBlog(newPage, this.config.itemsPerPage);
  }

  getBlog(pages: number, sizes: number) {
    this.subs1 = this.blogService.getAllForShow(pages - 1, sizes).subscribe(data => {
      this.blog = data.body.response;
      this.config.totalItems = data.headers.get('x-total-count');
    });
  }

  seePost(id: number) {
    this.router.navigate(['/blog', id]);
    // { queryParams: { page: this.config.currentPage, size: this.config.itemsPerPage } });
  }

  ngOnDestroy() {
    this.subs1?.unsubscribe();
    this.subs2?.unsubscribe();
  }
  private seo(): void {
    const seo: Seo = SEO.blog;
    this.metaTagService.setTitle(seo.title);
    this.metaTagService.setDescription(seo.description);
    this.metaTagService.setCanonicalURL(seo.canonical);
  }
}
