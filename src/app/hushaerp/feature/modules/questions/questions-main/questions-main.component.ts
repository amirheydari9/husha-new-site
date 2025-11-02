import { Component, OnInit } from '@angular/core';
import { Seo } from 'src/app/shared/model/seo.model';
import { MetaTagService } from 'src/app/shared/service/meta-tag.service';
import { SEO } from '../../../../../public/seo';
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
