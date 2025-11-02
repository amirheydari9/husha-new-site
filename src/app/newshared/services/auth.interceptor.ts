import { HttpEvent, HttpHandler, HttpHeaders, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable()

export class AuthInterceptor implements HttpInterceptor {
    private appid = '11';
    private url: string;
    private auth_url = 'https://test.ir';


    constructor(@Inject(PLATFORM_ID) private platformId: object) {
    }

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        let copyReq;
        let  currentUser; // = JSON.parse(localStorage.getItem('currentUser'));
        if (isPlatformBrowser(this.platformId)) { // for SSR
            currentUser = JSON.parse(localStorage.getItem('currentUser'));
        }
        let currentUrl = request.url.split('/')[0];
        switch (currentUrl) {
            case 'auth':
                this.url = this.auth_url;
                break;
        }
        if (currentUser) {
            if (currentUser.token) {
                copyReq = request.clone({
                    url: `${this.url}${request.url.replace(currentUrl, '')}`,
                    headers: new HttpHeaders({ 'appid': this.appid, 'Authorization': `${currentUser.token}` })
                });
            } else {
                copyReq = request.clone({
                    url: `${this.url}${request.url.replace(currentUrl, '')}`,
                    headers: new HttpHeaders({ 'appid': this.appid })
                });
            }

        } else {
            copyReq = request.clone({
                url: `${this.url}${request.url.replace(currentUrl, '')}`,
                headers: new HttpHeaders({ 'appid': this.appid })
            });
        }


        return next.handle(copyReq)
    }
}
