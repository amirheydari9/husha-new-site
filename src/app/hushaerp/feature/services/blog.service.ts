import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Blog } from '../models/blog';
import { LanguageService } from './language.service';
import { environment } from '../../../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class BlogService {
  cuLanguage: string = '';
  blogUrl: string = '';
  private url = environment.SERVER_API_URL + 'site/post';
  baseUrl: string = '';

  getIds: number[] = [];

  constructor(private http: HttpClient, private languageService: LanguageService) {
    // this.languageService.currentLanguage.subscribe(data => {
    //   this.cuLanguage = data;
    //   switch (this.cuLanguage) {
    //     case 'fa':
    //       this.blogUrl = 'blog.fa';
    //       break;
    //     case 'en':
    //       this.blogUrl = 'blog.en';
    //       break;
    //     case 'fr':
    //       this.blogUrl = 'blog.en';
    //       break;
    //   }
    //   this.baseUrl = this.url + '/' + this.blogUrl + '.json';
    // });
    // this.getAll(0 , 10);

  }

  getAllForShow(page: number, size: number): Observable<any> {
    const params = new HttpParams()
      .set('size', size)
      .set('page', page)
      .set('sort', 'id:DESC');
    return this.http.get<Blog>(`${this.url}/getAllForShow`, { params, observe: 'response' });
  }
  getAll(page: number, size: number): Observable<any> {
    const params = new HttpParams()
      .set('size', size)
      .set('page', page)
      .set('sort', 'id:DESC');
    return this.http.get<Blog>(`${this.url}`, { params, observe: 'response' });
  }

  getImage(id: number) {
    return this.http.get<any>(this.url + `${id}/image`);
  }

  create(blog: Blog): Observable<any> {
    return this.http.post<Blog>(this.url, blog);
  }

  edit(blog: Blog): Observable<any> {
    return this.http.put<Blog>(this.url + `/${blog.id}`, blog);
  }

  getId(id: number): Observable<any> {
    return this.http.get<Blog>(`${this.url}/showPost` + `/${id}`);
  }

  delete(id: number): Observable<any> {
    return this.http.delete<Blog>(this.url + `/${id}`);
  }
}
