import { Component, OnDestroy, OnInit } from '@angular/core';
import { DirectionService } from '../../../services/direction.service';
import { Subscription } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
import {MetaTagService} from '../../../../../shared/service/meta-tag.service';
import {Seo} from '../../../../../shared/model/seo.model';
import {SEO} from '../../../../../public/seo';

@Component({
    selector: 'app-terms',
    templateUrl: './terms.component.html',
    styleUrls: ['./terms.component.scss'],
    standalone: false
})
export class TermsComponent implements OnInit, OnDestroy {
  rightDirection: boolean;
  termsData: any;
  subs1: Subscription;
  subs2: Subscription;
  subs3: Subscription;
  constructor(
    private translate: TranslateService,
    private direction: DirectionService, private metaTagService: MetaTagService
  ) {
    this.seo();
  }

  ngOnInit(): void {
    this.getDirection();
    this.subs2 = this.translate.onLangChange.subscribe(() => {
      this.getMessages();
    });
  }

  getMessages() {
    this.subs3 = this.translate.get('modules.terms.notes').subscribe(data => this.termsData = data);
  }

  getDirection() {
    this.subs1 = this.direction.currentDirection.subscribe(dir => {
      this.rightDirection = dir !== 'ltr';
    });
  }

  ngOnDestroy() {
    this.subs1?.unsubscribe();
    this.subs2?.unsubscribe();
    this.subs3?.unsubscribe();
  }
  private seo(): void {
    const seo: Seo = SEO.terms;
    this.metaTagService.setTitle(seo.title);
    this.metaTagService.setDescription(seo.description);
    this.metaTagService.setCanonicalURL(seo.canonical);
  }
}
