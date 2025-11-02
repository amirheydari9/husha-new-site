import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ResWebinar } from '../models/res-webinar.model';
import { ReqWebinar } from '../models/req-webinar.model';
import { TheDocument } from '../models/document.model';
import {environment} from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class WebinarService {
  private url = environment.SERVER_API_URL + 'site/webinar';
  constructor(private httpClient: HttpClient) { }
  getAllIsEnable(page: number, size: number): Observable<any> {
    let params = new HttpParams()
      .set('size', size)
      .set('page', page)
    return this.httpClient.get<ResWebinar>(`${this.url}/getAllIsEnable`, { params, observe: 'response' });
  }
  getAll(page: number, size: number): Observable<any> {
    const params = new HttpParams()
      .set('size', size)
      .set('page', page)
    return this.httpClient.get<ResWebinar>(`${this.url}`, { params, observe: 'response' });
  }
  getById(webinarId: number): Observable<any> {
    return this.httpClient.get<ResWebinar>(`${this.url}/${webinarId}`);
  }
  getIsEnabledById(webinarId: number): Observable<any> {
    return this.httpClient.get<ResWebinar>(`${this.url}/getIsEnabledById/${webinarId}`);
  }
  showAllByService(search: string, serviceId: number): Observable<any> {
    const params = new HttpParams()
      .set('search', search);
    return this.httpClient.get<ResWebinar>(`${this.url}/show/allByService/${serviceId}`, { params });
  }
  add(webinar: ReqWebinar): Observable<any> {
    return this.httpClient.post<ResWebinar>(this.url, webinar);
  }
  update(webinar: ReqWebinar): Observable<any> {
    return this.httpClient.put<ResWebinar>(this.url + `/${webinar.id}`, webinar);
  }
  remove(id: number): Observable<any> {
    return this.httpClient.delete<ResWebinar>(this.url + `/${id}`);
  }
  downloadFilePost(webinarId: number): Observable<any> {
    return this.httpClient.get<ResWebinar>(`${this.url}/getByIdok/${webinarId}/image`);
  }

}
