import { Component, OnInit } from '@angular/core';
import {MetaTagService} from '../../../../../shared/service/meta-tag.service';
import {SEO} from '../../../../../public/seo';
import {Seo} from '../../../../../shared/model/seo.model';


@Component({
    selector: 'app-cooperation-main',
    templateUrl: './cooperation-main.component.html',
    styleUrls: ['./cooperation-main.component.scss'],
    standalone: false
})
export class CooperationMainComponent implements OnInit {

  constructor(private metaTagService: MetaTagService
  ) {
    this.seo();
  }

  ngOnInit(): void {
  }
  private seo(): void {
    const seo: Seo = SEO.cooperation;
    this.metaTagService.setTitle(seo.title);
    this.metaTagService.setDescription(seo.description);
    this.metaTagService.setCanonicalURL(seo.canonical);
  }
}
