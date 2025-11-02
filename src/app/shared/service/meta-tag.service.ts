import { Injectable, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';
import { LinkService } from './link.service';
// import { MetaService } from '@ngx-meta/core';
// import { SeoSocialShareService } from 'ngx-seo';

@Injectable({
  providedIn: 'root'
})
export class MetaTagService {
  link: HTMLLinkElement
  // private metaService: MetaService,
  constructor(@Inject(DOCUMENT) private document:Document, private titleService: Title, private meta: Meta, private linkService: LinkService) {
    this.link = this.document.createElement('link');
  }
  setCanonicalURL(url: string) { // change current canonical
    this.linkService.addTag({ rel: 'canonical', href: url });
  }
  setTitle(title: string) { //  change current title
    this.titleService.setTitle(title);
    // this.metaService.setTitle(title);

  }
  setDescription(des: string) { //  change current description
    this.meta.updateTag({ name: 'description', content: des });
    // this.metaService.setTag('description', des);

  }
  setNoFollowAllUrl() {
    // this.link = this.document.querySelectorAll('a'); TODO
    const frameZones = Array.from(this.document.querySelectorAll('a'));
    frameZones.forEach((e: any) => {
      e.setAttribute('rel', 'nofollow');
    });
  }
  setRobots(noIndex: boolean, noFollow: boolean) {
    let myContent;
    myContent = '';
    if (noIndex && noFollow) {
      myContent = 'NOINDEX, NOFOLLOW';
    } else if (noIndex) {
      myContent = 'NOINDEX';
    } else if (noFollow) {
      myContent = ' NOFOLLOW';
    }
    if (myContent !== '') {
      this.meta.updateTag({ name: 'robots', content: myContent });
    }

  }
  setTwitterMeta(card?: string, site?: string, title?: string, description?: string, image?: string) {
    if (card !== undefined) {
      this.meta.updateTag({ name: 'twitter:card', content: card });
    }
    if (site !== undefined) {
      this.meta.updateTag({ name: 'twitter:site', content: site });
    }
    if (title !== undefined) {
      this.meta.updateTag({ name: 'twitter:title', content: title });
    }
    if (description !== undefined) {
      this.meta.updateTag({ name: 'twitter:description', content: description });
    }
    if (image !== undefined) {
      this.meta.updateTag({ name: 'twitter:image', content: image });
    }

  }
  // Open Graph
  setOgMeta(type: string, siteName: string, title: string, description: string, image: string, locale: string, url: string) {
    if (type !== undefined) {
      this.meta.updateTag({ property: 'og:type', content: type });
    }
    if (siteName !== undefined) {
      this.meta.updateTag({ property: 'og:site_name', content: siteName });
    }
    if (title !== undefined) {
      this.meta.updateTag({ property: 'og:title', content: title });
    }
    if (description !== undefined) {
      this.meta.updateTag({ property: 'og:description', content: description });
    }
    if (image !== undefined) {
      this.meta.updateTag({ property: 'og:image', content: image });
    }
    if (locale !== undefined) {
      this.meta.updateTag({ property: 'og:locale', content: locale });
    }
    if (url !== undefined) {
      this.meta.updateTag({ property: 'og:url', content: url });
    }
  }

}
