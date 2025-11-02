import { Injectable } from '@angular/core';
import {Observable} from 'rxjs';
import {HttpClient, HttpParams} from '@angular/common/http';
import { Product } from 'src/app/shared/model/products';

@Injectable({
  providedIn: 'root'
})
export class ServicesDashboradService {
  private url = '/../../../assets/config/product.fa.json';
  constructor(private http: HttpClient) { }

  getProducts(): Observable<any> {
    return this.http.get<Product>(this.url);
  }

  getProductsId(id): Observable<any> {
    const params = new HttpParams()
      .set('id', id);
    return this.http.get<Product>(this.url + '?', {params});
  }

  addGroup(data: Product): Observable<any> {
    return this.http.post(this.url + '/user-groups', data);
  }

  editGroups(object): Observable<any> {
    const model = object;
    return this.http.put(this.url + `/user-groups/${model.id}`, model);
  }

  deleteGroup(id: string) {
    return this.http.delete(this.url + `/user-groups/${id}`);
  }
}
