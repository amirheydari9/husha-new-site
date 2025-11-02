import { ChangeDetectorRef, Component, HostListener, Inject, OnInit, PLATFORM_ID, ViewChild, ElementRef } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';
import { DirectionService } from '../../services/direction.service';
import { NavigationEnd, Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
    selector: 'jhi-main',
    templateUrl: './main.component.html',
    styleUrls: ['./main.component.scss'],
    standalone: false
})
export class MainComponent implements OnInit {
  language: any;
  direction: string;
  rightDirection: boolean;
  selectedLanguage: string;
  directionModal = true;
  isShow: boolean;
  topPosToStartShowing = 250;
  spinnerId: string = 'loading-1-1-1';
  show = false;

  constructor(public translate: TranslateService, private changeDetectorRef: ChangeDetectorRef,
    private languageService: LanguageService,
    private router: Router,
    private directionService: DirectionService, @Inject(PLATFORM_ID) private platformId: object) {
    if (isPlatformBrowser(this.platformId)) { // for SSR
      this.show = true;
    }

    this.translate.addLangs(['en', 'fa']);
    // const browserLang = translate.getBrowserLang();
    this.languageService.currentLanguage.subscribe(data => {
      if (data === 'fa') {
        document.body.classList.add('faClass');
      } else {
        document.body.classList.remove('faClass');
      }
      this.selectedLanguage = data;
    });
    this.translate.setDefaultLang(this.selectedLanguage);
    this.translate.use(this.selectedLanguage);
    this.directionService.currentDirection.subscribe(dir => {
      this.direction = dir;
      document.getElementsByTagName('html')[0].setAttribute('dir', this.direction);
    });
  }
  @HostListener('window:scroll') checkScroll() {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    this.isShow = scrollPosition >= this.topPosToStartShowing;
  }
  ngOnInit(): void {
    this.router.events.subscribe(evt => {
      if (!(evt instanceof NavigationEnd)) {
        return;
      }
      if (isPlatformBrowser(this.platformId)) { // for SSR
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'smooth'
        });
      }
    });
    this.changeDirection();
    // this.checkScroll();
  }

  changeDirection() {
    this.directionService.currentDirection.subscribe(dir => {
      this.rightDirection = dir !== 'ltr';
    });
  }

  setLanguage($event) {
    this.languageService.setLang($event);
    this.translate.use($event);
    if ($event === 'fa') {
      this.directionService.setDirection('rtl');
    } else {
      this.directionService.setDirection('ltr');
    }
    // location.reload();
  }
  gotoTop() {
    window.scroll({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }
  ngAfterViewInit(): void {
    this.changeDetectorRef.detectChanges();
    const elem = document.getElementById(this.spinnerId);
    if (elem) {
      elem.style.display = "none";
    }
  }
}
