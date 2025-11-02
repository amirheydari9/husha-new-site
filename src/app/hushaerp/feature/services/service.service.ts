import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Service } from '../models/service';
import { FilterOptService } from '../models/filter-opt-service.model';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  private url = environment.SERVER_API_URL + 'service';


  constructor(private http: HttpClient) { }


  show(page?, size?): Observable<any> {
    const params = new HttpParams()
      .set('size', size)
      .set('page', page);
    return this.http.get<Service>(`${this.url}/show/all`, { params });
  }
  get(page?, size?): Observable<any> {
    const params = new HttpParams()
      .set('size', size)
      .set('page', page);
    return this.http.get<Service>(`${this.url}/getAll`, { params });
  }


  create(service): Observable<any> {
    return this.http.post<Service>(`${this.url}/`, service);
  }

  edit(service): Observable<any> {
    return this.http.put<Service>(this.url + `/update/${service.id}`, service);
  }

  showId(id): Observable<any> {
    return this.http.get<Service>(this.url + `/show/${id}`);
  }
  getId(id): Observable<any> {
    return this.http.get<Service>(this.url + `/get/${id}`);
  }

  delete(id): Observable<any> {
    return this.http.delete<Service>(this.url + `/delete/${id}`);
  }
  getAllServiceSummeryByCategory(): Observable<any> {
    return this.http.get<FilterOptService>(`${this.url}/getAllServiceSummeryByCategory`);
  }

  getAllServiceSummeryByType(): Observable<any> {
    return this.http.get<FilterOptService>(`${this.url}/getAllServiceSummeryByType`);
  }
}
