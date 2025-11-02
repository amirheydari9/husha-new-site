import { Component, OnInit } from '@angular/core';
import { SEO } from '../../../../../public/seo';
import {MetaTagService} from '../../../../../shared/service/meta-tag.service';
import {Seo} from '../../../../../shared/model/seo.model';
@Component({
    selector: 'jhi-questions-main',
    templateUrl: './questions-main.component.html',
    styleUrls: ['./questions-main.component.scss'],
    standalone: false
})
export class QuestionsMainComponent implements OnInit {
  constructor( private metaTagService: MetaTagService,
  ) {
    this.seo();
  }
  ngOnInit(): void {
  }
  private seo(): void {
    const seo: Seo = SEO.questions;
    this.metaTagService.setTitle(seo.title);
    this.metaTagService.setDescription(seo.description);
    this.metaTagService.setCanonicalURL(seo.canonical);
  }
}
