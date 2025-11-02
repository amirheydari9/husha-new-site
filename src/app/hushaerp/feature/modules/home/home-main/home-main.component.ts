import { Component, OnInit } from '@angular/core';
import { SwiperOptions } from 'swiper';
import { TranslateService } from '@ngx-translate/core';
// import { LanguageService } from 'src/app/hushaerp/feature/services/language.service';
import { ServiceService } from '../../../services/service.service';
import { BlogService } from '../../../services/blog.service';
// import { Seo } from 'src/app/shared/model/seo.model';
// import { SEO } from 'src/app/public/seo';
// import { MetaTagService } from 'src/app/shared/service/meta-tag.service';
import { map } from 'rxjs/operators';
import {MetaTagService} from '../../../../../shared/service/meta-tag.service';
import {LanguageService} from '../../../services/language.service';
import {Seo} from '../../../../../shared/model/seo.model';
import {SEO} from '../../../../../public/seo';

@Component({
    selector: 'jhi-home-main',
    templateUrl: './home-main.component.html',
    styleUrls: ['./home-main.component.scss'],
    standalone: false
})
export class HomeMainComponent implements OnInit {
  products$:any;
  blogs$:any;
  homeAbouts$:any;
  adverbSwipper$:any;
  changeLang: boolean;
  config: SwiperOptions = {
    pagination: { el: '.swiper-pagination', clickable: true },
    mousewheel: true,
    slidesPerView: 1,
    spaceBetween: 10,
    navigation: {
      nextEl: '.swiper-next',
      prevEl: '.swiper-prev',
    },
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    breakpoints: {
      400: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
      900: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
      1200: {
        slidesPerView: 4,
        spaceBetween: 30,
      },
    },
  };

  configNews: SwiperOptions = {
    pagination: { el: '.swiper-pagination', clickable: true },
    mousewheel: true,
    slidesPerView: 1,
    spaceBetween: 10,
    navigation: {
      nextEl: '.swiper-next',
      prevEl: '.swiper-prev',
    },
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
        spaceBetween: 40,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 50,
      },
    },
  };
  configAdverb: SwiperOptions = {
    direction: 'vertical',
    slidesPerView: 1,
    spaceBetween: 30,
    mousewheel: true,
    autoplay: {
      delay: 3500,
      disableOnInteraction: false,
    },
  };
  constructor(
    private productService: ServiceService,
    private blogService: BlogService,
    private languageService: LanguageService,
    private translateService: TranslateService,
    private metaTagService: MetaTagService
  ) {
    this.seo();
  }

  ngOnInit(): void {
    this.products$ = this.productService
      .show(0, 100)
      .pipe(map((data) => data.response));
    this.blogs$ = this.blogService
      .getAllForShow(0, 10)
      .pipe(map((data) => data.body.response));
    this.homeAbouts$ = this.translateService
      .get('modules.home.cards')
      .pipe(map((data) => [...data]));
    this.adverbSwipper$ = this.translateService
      .get('modules.adverb')
      .pipe(map((data) => [...data]));
    // const data = this.activatedRoute.snapshot.data.homeData;
    // if (data) {
    //   if (!data[0].error) {
    //     this.products = data[0].response;
    //   }
    //   if (!data[1].body.error) {
    //     this.blogs = data[1].body.response;
    //   }
    // }
    // this.getCards();
    // this.getAdverb();
    // this.getProduction();
    // this.getBlog();
    // this.subs1 = this.translateService.onLangChange.subscribe(() => {
    //   this.getCards();
    //   this.getAdverb();
    // });
    // this.translateService.onLangChange.subscribe();
  }
  private seo(): void {
    const seo: Seo = SEO.home;
    this.metaTagService.setTitle(seo.title);
    this.metaTagService.setDescription(seo.description);
    this.metaTagService.setCanonicalURL(seo.canonical);
  }
}
