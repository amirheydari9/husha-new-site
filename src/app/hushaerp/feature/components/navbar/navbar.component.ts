import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { SessionStorageService } from 'ngx-webstorage';
import {environment} from '../../../../../environments/environment';
import {TokenService} from '../../../../core/auth/token.service';
import {AuthService} from '../../../../core/auth/auth.service';
import {UserService} from '../../../../core/user/user.service';
import {WEB_STORAGE} from '../../../../public/web-storage';
// import { WEB_STORAGE } from 'src/app/public/web-storage';
// import { TokenService } from 'src/app/core/auth/token.service';
// import { AuthService } from 'src/app/core/auth/auth.service';
// import { UserService } from 'src/app/core/user/user.service';
// import { environment } from 'src/environments/environment';

@Component({
    selector: 'jhi-navbar',
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.scss'],
    standalone: false
})
export class NavbarComponent implements OnInit {
  imageCdnUrl = environment.CDN + 'svg/';
  @Input() rightDir: boolean;
  @Output() changeLanguage = new EventEmitter<string>();
  @Output() changeDirection = new EventEmitter<any>();
  menuList: Array<any>;
  ls = WEB_STORAGE;
  userName: string = '';
  blueBackground: boolean;
  gradiantBackground: boolean;
  whiteMenu: boolean = false;
  activeCustom: string = 'active-custom-normal';
  href;
  constructor(
    private tokenService: TokenService,
    private router: Router, private sessionStorageService: SessionStorageService,
    private authService: AuthService,
    private userService: UserService,
    private translate: TranslateService) {
  }

  ngOnInit(): void {
    this.userName = this.sessionStorageService.retrieve(this.ls.ACCOUNT_NAME);
    this.href = this.router.url;
    this.changeBackground(this.href);
    this.getSideNavbar();
    this.translate.onLangChange.subscribe(() => {
      this.getSideNavbar();
    });
    this.router.events.subscribe((val) => {
      if (val instanceof NavigationEnd) {
        if (val.url.includes('/services/')) {
          this.blueBackground = false;
          this.gradiantBackground = false;
          this.setMenuColor();
        }
      }
    });
    this.sessionStorageService.observe(this.ls.ACCOUNT_NAME).subscribe(data => {
      if (data) {
        this.userName = data;
      }
    });
  }

  getSideNavbar() {
    this.translate.get('modules.sidenav').subscribe(data => {
      this.menuList = [...data];
    });
  }

  setLang(value: string) {
    this.changeLanguage.emit(value);
  }

  changDirection() {
    this.changeDirection.emit();
  }

  isAuthenticated() {
    return this.tokenService.getToken();
  }
  isAdmin(): boolean {
    return this.userService.isAdmin();
  }
  logout() {
    this.authService.logout();
    // this.router.navigate(['home']);
  }
  changeBackground(state: string) {
    this.blueBackground = state === '/about';
    this.gradiantBackground = state === '/services';
    if (state === '/signin') {
      this.blueBackground = false;
      this.gradiantBackground = false;
    }
    this.setMenuColor();
  }
  private setMenuColor(): void {
    this.whiteMenu = this.blueBackground || this.gradiantBackground;
    this.activeCustom = this.whiteMenu ? 'active-custom-white' : 'active-custom-normal';
  }
}
