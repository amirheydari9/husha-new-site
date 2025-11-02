import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Blog } from '../../../models/blog';
import { BlogService } from '../../../services/blog.service';
import { Subscription } from 'rxjs';
import {MetaTagService} from '../../../../../shared/service/meta-tag.service';
import {Seo} from '../../../../../shared/model/seo.model';
import {SEO} from '../../../../../public/seo';
// import { MetaTagService } from 'src/app/shared/service/meta-tag.service';
// import { Seo } from 'src/app/shared/model/seo.model';
// import { SEO } from 'src/app/public/seo';

@Component({
    selector: 'jhi-blog-details',
    templateUrl: './blog-details.component.html',
    styleUrls: ['./blog-details.component.scss'],
    standalone: false
})
export class BlogDetailsComponent implements OnInit, OnDestroy {
  blogData: Blog;
  postPage: string;
  postSize: string;
  id: any;
  subs1: Subscription;

  constructor(private route: ActivatedRoute, private blogService: BlogService, private metaTagService: MetaTagService,
    private router: Router) {
  }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.postPage = this.route.snapshot.queryParamMap.get('page');
    this.postSize = this.route.snapshot.queryParamMap.get('size');
    this.getEachBlogs();
  }

  goBack() {
    this.router.navigate(['/blog'], { queryParams: { page: this.postPage, size: this.postSize } });
  }
  getEachBlogs() {
    this.subs1 = this.blogService.getId(this.id).subscribe(data => {
      this.seo(data.response);
      this.blogData = data.response;
    });
  }
  ngOnDestroy() {
    this.subs1?.unsubscribe();
  }
  private seo(blog: Blog): void {
    const seo: Seo = SEO.blog;
    this.metaTagService.setTitle(blog.headTitle || blog.title);
    this.metaTagService.setDescription(blog.headDescription || blog.summary || seo.description);
    this.metaTagService.setCanonicalURL(seo.canonical + '/' + this.id);
  }
}
