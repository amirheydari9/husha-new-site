import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { RegisterFormUsers } from '../models/registerFormUsers';

import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { environment } from '../../../../environments/environment';
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthenticationService {
  private currentUserSubject: BehaviorSubject<RegisterFormUsers>;
  public currentUser: Observable<RegisterFormUsers>;
  baseUrl = environment.baseUrl;
  readonly JWT = environment.JWT;

  constructor(private http: HttpClient, private router: Router,
    private toast: ToastrService) {
    this.currentUserSubject = new BehaviorSubject<RegisterFormUsers>(JSON.parse(localStorage.getItem('currentUser')));
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): RegisterFormUsers {
    return this.currentUserSubject.value;
  }

  loginRequest(username: string, password: string): Observable<any> {
    const form = new FormData();
    form.append('username', username);
    form.append('password', password);
    return this.http.post<any>(this.baseUrl + 'users/authenticate', form);
  }

  // fake login
  login(username, password) {
    return this.http.post<any>(this.baseUrl + 'users/authenticate', { username, password })
      .pipe(map(user => {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUserSubject.next(user);
        return user;
      }));
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  public hasToken() {
    // if (isPlatformBrowser(this.platformId)) { // for SSR
    return localStorage.getItem(this.JWT);
    // }
  }

  public authenticated(): Promise<boolean> {
    return Promise.resolve(!!this.hasToken());
  }

  public getToken(): Promise<string> {
    return Promise.resolve(this.hasToken());
  }

  public setToken(token: string): Promise<any> {
    localStorage.setItem(this.JWT, token);
    return Promise.resolve();
  }
}
