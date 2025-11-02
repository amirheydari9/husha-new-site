import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {Subscription} from 'rxjs';
import {ResGuideline} from '../../../models/res-guideline.model';
import {GuidelinesService} from '../../../services/guidelines.service';
import {MetaTagService} from '../../../../../shared/service/meta-tag.service';
import {Seo} from '../../../../../shared/model/seo.model';
import {SEO} from '../../../../../public/seo';

@Component({
  selector: 'app-guideline-details',
  templateUrl: './guideline-details.component.html',
  styleUrls: ['./guideline-details.component.scss'],
  standalone: false
})
export class GuidelineDetailsComponent implements OnInit {

  guideline: ResGuideline;
  postPage: string;
  postSize: string;
  id: any;
  subs1: Subscription;
  rightDirection: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private guidelinesService: GuidelinesService,
    private metaTagService: MetaTagService,
    private router: Router
  ) {
  }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.postPage = this.route.snapshot.queryParamMap.get('page');
    this.postSize = this.route.snapshot.queryParamMap.get('size');
    this.getData();
  }

  goBack() {
    this.router.navigate(['/guideline'], {queryParams: {page: this.postPage, size: this.postSize}});
  }

  getData() {
    this.subs1 = this.guidelinesService.showGuidelinesById(this.id).subscribe(data => {
      this.seo(data.response);
      this.guideline = data.response;
    });
  }

  ngOnDestroy() {
    this.subs1?.unsubscribe();
  }

  private seo(guideline: ResGuideline): void {
    const seo: Seo = SEO.guideline;
    this.metaTagService.setTitle(guideline.headTitle || guideline.title);
    this.metaTagService.setDescription(guideline.headDescription);
    this.metaTagService.setCanonicalURL(seo.canonical + '/' + this.id);
  }

  public getFileName(url: string): string {
    if (!url) {
      return '';
    }
    return url.replace(/^.*[\\\/]/, '');
  }
}
