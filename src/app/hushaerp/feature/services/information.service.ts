import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Blog} from '../models/blog';

@Injectable({
  providedIn: 'root'
})
export class InformationService {
  private url = 'assets/config/blog.fa.json';
  constructor(private http: HttpClient) { }

  get(page? , size?): Observable<any> {
    const params = new HttpParams()
      .set('size' , size)
      .set('page' , page)
      .set('sort' , 'id:ASC');
    return this.http.get<Blog>(this.url , {params});
  }

  create(blog): Observable<any> {
    return this.http.post<Blog>(this.url , blog );
  }

  edit(blog): Observable<any> {
    return this.http.put<Blog>(this.url + `/${blog.id}`, blog );
  }

  getId(id): Observable<any> {
    return this.http.get<Blog>(this.url + `/${id}` );
  }

  delete(id): Observable<any> {
    return this.http.delete<Blog>(this.url + `/${id}` );
  }
}
