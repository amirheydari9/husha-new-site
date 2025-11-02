import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {AuthenticationService} from '../../feature/services/authentication.service';
import {environment} from '../../../../environments/environment';
// import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AdminLoginService {
  readonly url = environment.baseUrl;

  constructor(private authen: AuthenticationService,
              private http: HttpClient) { }

  public logout(): Promise<any> {
    return Promise.resolve(window.localStorage.removeItem(environment.JWT));
  }

  public login(username: string, password: string): Promise<any> {
    const form = new FormData();
    form.append('username', username);
    form.append('password', password);
    return this.http.post(this.url + '/auth/login', form, {responseType: 'text'}).toPromise()
      .then(token => this.authen.setToken(token));
  }
}
