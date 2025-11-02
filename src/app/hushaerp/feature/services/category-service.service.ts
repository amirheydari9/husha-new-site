import { Injectable } from '@angular/core';
import {environment} from '../../../../environments/environment';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Category} from '../models/category';
import {Service} from '../models/service';


@Injectable({
  providedIn: 'root'
})
export class CategoryServiceService {
  private url = environment.SERVER_API_URL + 'service';
  constructor(private http: HttpClient) { }

  getAllCategories(): Observable<any> {
    return this.http.get<Category>(this.url + '/category');
  }

  getServiceType(): Observable<any> {
    return this.http.get<any>(this.url + '/type');
  }

  getByCategory(id): Observable<any> {
    return this.http.get<Service>(this.url  + `/category/${id}/systems`);
  }

  getByType(id): Observable<any> {
    return this.http.get<Service>(this.url  + `/type/${id}/systems`);
  }



  create(catergory): Observable<any> {
    return this.http.post<Category>(this.url + '/category', catergory );
  }

  edit(category): Observable<any> {
    return this.http.put<Category>(this.url + `/${category.id}`, category );
  }

  getId(id): Observable<any> {
    return this.http.get<Category>(this.url + `/category/${id}` );
  }

  delete(id): Observable<any> {
    return this.http.delete<Category>(this.url + `/${id}` );
  }

}
