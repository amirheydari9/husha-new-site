import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { SessionStorageService } from 'ngx-webstorage';
import { Router } from '@angular/router';
import { User } from './user.model';
import { tap } from 'rxjs/operators';
import {environment} from '../../../environments/environment';
import {WEB_STORAGE} from '../../public/web-storage';

@Injectable({ providedIn: 'root' })
export class UserService {
    SERVER_API_URL = environment.SERVER_API_URL;
    private readonly sso = 'sso';
    private headers = new HttpHeaders().set('Content-Type', 'application/json; charset=utf-8');
    constructor(private http: HttpClient,
        private sessionStorageService: SessionStorageService,
        private router: Router) {
    }
    public getAvatar(): Observable<Blob> {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        });
        return this.http.get<any>(`${this.SERVER_API_URL}/${this.sso}/user/avatar/my`, { headers, responseType: 'blob' as 'json' });
    }
    public getMy(): Observable<any> {
        return this.http.get<User>(this.SERVER_API_URL + `${this.sso}/user/my`).pipe(
            tap((resp: any) => {
                if (!resp.error) {
                    const user: User = resp.response;
                    this.storeUserData(user);
                }
            })
        );
    }
    public storeUserData(user: User): void {
        this.sessionStorageService.clear(WEB_STORAGE.MOBILE);
        this.sessionStorageService.store(WEB_STORAGE.ACCOUNT_NAME, (user.name || '-') + ' ' + (user.family || '-'));
        this.sessionStorageService.store(WEB_STORAGE.ROLES, user.roles);
        if (this.isAdmin()) {
            this.router.navigateByUrl('/panel');
        } else {
            this.router.navigateByUrl('/home');
        }
    }
    public isAdmin(): boolean {
        const roles: string[] = this.sessionStorageService.retrieve(WEB_STORAGE.ROLES);
        if (!roles) {
            return false;
        }
        return (roles.indexOf("SUPERADMIN") !== -1);
    }
}
