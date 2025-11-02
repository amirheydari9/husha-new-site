import { Injectable } from '@angular/core';
import {environment} from '../../../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Blog} from '../models/blog';
import {Cooperation} from '../models/cooperation';

@Injectable({
  providedIn: 'root'
})
export class CooperationService {
  private url = environment.SERVER_API_URL + 'site/cooperation';
  baseUrl: string;
  constructor(private http: HttpClient) { }

  getId(id:number): Observable<any> {
    return this.http.get<Blog>(this.url + `/${id}` );
  }

  create(model:Cooperation): Observable<any>{
    return this.http.post<Cooperation>(this.url , model);
  }
}



