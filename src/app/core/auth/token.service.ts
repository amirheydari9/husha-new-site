import { Injectable } from '@angular/core';
import { SessionStorageService } from 'ngx-webstorage';
import { WEB_STORAGE } from 'src/app/public/web-storage';
const ACCESS_TOKEN = WEB_STORAGE.ACCESS_TOKEN;
const REFRESH_TOKEN = WEB_STORAGE.REFRESH_TOKEN;

@Injectable({
  providedIn: 'root'
})
export class TokenService {
  constructor(private sessionStorageService: SessionStorageService) { }
  getToken(): string {
    return this.sessionStorageService.retrieve(ACCESS_TOKEN);
  }

  getRefreshToken(): string {
    return this.sessionStorageService.retrieve(REFRESH_TOKEN);
  }

  saveToken(token: any): void {
    this.sessionStorageService.store(ACCESS_TOKEN, token);
    // this.cookieService.set(ACCESS_TOKEN, token, { domain: 'erp.hushaerp.com' });
  }

  saveRefreshToken(refreshToken: any): void {
    this.sessionStorageService.store(REFRESH_TOKEN, refreshToken);
  }

  removeToken(): void {
    this.sessionStorageService.clear();
    // this.cookieService.deleteAll();
  }

  removeRefreshToken(): void {
    this.sessionStorageService.clear(REFRESH_TOKEN);
  }
}
