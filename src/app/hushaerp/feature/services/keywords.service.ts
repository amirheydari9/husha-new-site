import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Keyword} from '../models/keyword';
import {environment} from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class KeywordsService {
  keywordUrl: string;
  private url = environment.SERVER_API_URL + 'site/keyword';
  baseUrl: string;

  constructor(private http: HttpClient) { }

  get(page? , size? , sort?): Observable<any> {
    const params = new HttpParams()
      .set('size' , size)
      .set('page' , page)
      .set('sort' , 'title:ASC');
    return this.http.get<Keyword>(this.url , {params});
  }

  create(keyword): Observable<any> {
    return this.http.post<Keyword>(this.url , keyword);
  }

  edit(keyword): Observable<any> {
    return this.http.put<Keyword>(this.url + `/${keyword.id}`, keyword );
  }

  getId(id): Observable<any> {
    return this.http.get<Keyword>(this.url + `/${id}` );
  }

  delete(id): Observable<any> {
    return this.http.delete<Keyword>(this.url + `/${id}` );
  }
}
