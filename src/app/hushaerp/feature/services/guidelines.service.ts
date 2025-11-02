import { HttpParams, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ReqGuidelines } from '../models/req-guidelines.model';
import { TheDocument } from '../models/document.model';
import { ResGuideline } from '../models/res-guideline.model';
import {environment} from '../../../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class GuidelinesService {
  private url = environment.SERVER_API_URL + 'site/guideline';
  constructor(private httpClient: HttpClient) { }
  showAllGuidelines(page: number, size: number, serviceId: number, search: string = ''): Observable<any> {
    let params = new HttpParams()
      .set('size', size)
      .set('page', page)
      .set('search', search);
    if (serviceId) {
      params = params.append('serviceId', serviceId);
    }
    return this.httpClient.get<ResGuideline>(`${this.url}/show/all`, { params, observe: 'response' });
  }
  getAllGuidelines(page: number, size: number, search: string = ''): Observable<any> {
    const params = new HttpParams()
      .set('size', size)
      .set('page', page)
      .set('search', search)
    return this.httpClient.get<ResGuideline>(`${this.url}`, { params, observe: 'response' });
  }
  getGuidelinesById(guidelinId: number): Observable<any> {
    return this.httpClient.get<ResGuideline>(`${this.url}/${guidelinId}`);
  }
  showGuidelinesById(guidelinId: number): Observable<any> {
    return this.httpClient.get<ResGuideline>(`${this.url}/show/${guidelinId}`);
  }
  showAllGuidelinesByService(search: string, serviceId: number): Observable<any> {
    const params = new HttpParams()
      .set('search', search);
    return this.httpClient.get<ResGuideline>(`${this.url}/show/allByService/${serviceId}`, { params });
  }
  addGuideline(guideline: ReqGuidelines): Observable<any> {
    return this.httpClient.post<ResGuideline>(this.url, guideline);
  }
  updateGuideline(guideline: ReqGuidelines): Observable<any> {
    return this.httpClient.put<ResGuideline>(this.url + `/${guideline.id}`, guideline);
  }
  removeGuideline(id: number): Observable<any> {
    return this.httpClient.delete<ResGuideline>(this.url + `/${id}`);
  }
  editGuidelineDocument(guidelineId: number, document: TheDocument): Observable<any> {
    return this.httpClient.put<ResGuideline>(this.url + `/${guidelineId}/editDocument/${document.id}`, document);
  }
  addDocumentToGuideline(guidelineId: number, document: TheDocument): Observable<any> {
    return this.httpClient.put<TheDocument>(this.url + `/${guidelineId}/addDocument`, document);
  }
  removeAllDocumentFromGuideline(guidelineId: number): Observable<any> {
    return this.httpClient.delete<ResGuideline>(this.url + `/${guidelineId}/removeAllDocument`);
  }
  removeDocumentFromGuideline(guidelineId: number, guidelineDocumentId: number): Observable<any> {
    return this.httpClient.delete<ResGuideline>(this.url + `/${guidelineId}/removeDocument/${guidelineDocumentId}`);
  }

}
