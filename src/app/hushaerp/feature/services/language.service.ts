import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Subject } from 'rxjs';
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private lang: Subject<string> = new BehaviorSubject<string>(this.getValue() );
  currentLanguage = this.lang.asObservable();
  constructor(private http: HttpClient, @Inject(PLATFORM_ID) private platformId: object) { }

  public getIPAddress() {
    return this.http.get('http://api.ipify.org/?format=json');
  }

  setLang(language: string) {
    localStorage.setItem('currentLanguage', JSON.stringify(language));
    this.lang.next(language);
  }
  getValue() {
    if (isPlatformBrowser(this.platformId)) { // for SSR
      return JSON.parse(localStorage.getItem('currentLanguage')) || 'fa';
    }
  }
}
