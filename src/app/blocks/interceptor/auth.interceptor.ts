import { throwError } from 'rxjs';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Router } from '@angular/router';
import { map, catchError, tap } from 'rxjs/operators';
import { AuthService } from 'src/app/core/auth/auth.service';
import { TokenService } from 'src/app/core/auth/token.service';
import { Inject, Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class AuthInterceptor implements HttpInterceptor {
    SERVER_API_URL = environment.SERVER_API_URL;
    constructor(private router: Router,
        private tokenService: TokenService,
        private authService: AuthService
    ) { }
    intercept(request: HttpRequest<any>, next: HttpHandler): any {

        const token = this.tokenService.getToken();
        const refreshToken = this.tokenService.getRefreshToken();

        if (token) {
            request = request.clone({
                setHeaders: {
                    Authorization: 'Bearer ' + token
                }
            });
        }

        if (!request.headers.has('Content-Type')) {
            request = request.clone({
                setHeaders: {
                    'content-type': 'application/json'
                }
            });
        }

        request = request.clone({
            headers: request.headers.set('Accept', 'application/json')
        });
        return next.handle(request).pipe(
            tap(
                (event: HttpEvent<any>) => { },
                (err: any) => {
                    if (err instanceof HttpErrorResponse) {
                        if (+err.status === 401) { // unauthorized
                            if (err.error.error == 'invalid_token') {
                                this.authService.refreshToken()
                                    .subscribe(() => {
                                    });
                            } else {
                                this.authService.logout();
                            }
                        }
                    }
                }
            )
        );
    }
}
