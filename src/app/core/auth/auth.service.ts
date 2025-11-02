import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
// import { ReqRegisterOrLogin } from 'src/app/shared/service/req-register-or-login.model';
// import { environment } from 'src/environments/environment';
import { User } from '../user/user.model';
import { TokenService } from './token.service';
import {environment} from '../../../environments/environment';
import {ReqRegisterOrLogin} from '../../shared/service/req-register-or-login.model';
const API_URL = environment.SERVER_API_URL + 'sso/';
const HTTP_OPTIONS = {
  headers: new HttpHeaders({
    'Content-Type': 'application/x-www-form-urlencoded',
    Authorization: 'Basic SHVzaGFXZWJTaXRlOlgtWkQmVypAOFFlOUslLTMzQXM0Q3dZNHVTUmdxRlRnZnhaU2IhTXR2QmQ2cTUkR1hQYURudDlMTUNfWUJTblI3UVFNUnRlNnolS3BkYnMrNHJKJCshWnp4V2hEQytWNkorcDJIXjVac3JzIStIZmp6IzkydF84LTNmekozQXpQ',
  })
};
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private static handleError(error: HttpErrorResponse): any {
    if (error.error instanceof ErrorEvent) {
      console.error('An error occurred:', error.error.message);
    } else {
      console.error(
        `Backend returned code ${error.status}, ` +
        `body was: ${error.error}`);
    }
    return throwError(
      'Something bad happened; please try again later.');
  }
  constructor(private http: HttpClient, private tokenService: TokenService) {
  }
  login(loginData: User): Observable<any> {
    this.tokenService.removeToken();
    this.tokenService.removeRefreshToken();
    const params = new HttpParams()
      .append('username', loginData.username!)
      .append('password', loginData.password!)
      .append('grant_type', 'password');
    const apiUrl = 'https://sso.hushaerp.com/';
    return this.http.post<any>(apiUrl + `oauth/token`,
      params, HTTP_OPTIONS)
      .pipe(
        tap(res => {
          if (res.access_token) {
            this.tokenService.saveToken(res.access_token);
            this.tokenService.saveRefreshToken(res.refresh_token);
          }
        }),
        catchError(AuthService.handleError)
      );
  }
  public registerAccount(reqRegisterOrLogin: ReqRegisterOrLogin): Observable<any> { // sms code
    return this.http.post<any>(API_URL + `oauth/registerOrLogin`, reqRegisterOrLogin);
  }
  refreshToken(): Observable<any> {
    const refreshToken = this.tokenService.getRefreshToken();
    this.tokenService.removeToken();
    this.tokenService.removeRefreshToken();
    const params = new HttpParams()
      .append('refresh_token', refreshToken)
      .append('grant_type', 'refresh_token');
    return this.http.post<any>(API_URL + `oauth/token`,
      params, HTTP_OPTIONS)
      .pipe(
        tap(res => {
          if (res.access_token) {
            this.tokenService.saveToken(res.access_token);
            this.tokenService.saveRefreshToken(res.refresh_token);
          }
        }),
        catchError(AuthService.handleError)
      );
  }

  logout(): void {
    this.tokenService.removeToken();
    this.tokenService.removeRefreshToken();
  }
  secured(): Observable<any> {
    return this.http.get<any>(API_URL + 'secret')
      .pipe(catchError(AuthService.handleError));
  }
}
