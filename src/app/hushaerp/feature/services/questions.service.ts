import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { LanguageService } from './language.service';
import { Observable } from 'rxjs';
import { Questions } from '../models/questions';
import { QuestionFilter } from '../models/question-filter.model';
import { environment } from '../../../../environments/environment.prod';
import { ReqQuestion } from '../models/req-question.model';

@Injectable({
  providedIn: 'root'
})
export class QuestionsService {
  readonly baseUrl: string = environment.SERVER_API_URL + 'site/question';

  constructor(private httpClient: HttpClient, private languageService: LanguageService) {
  }
  getQuestions(serviceId: number = 0, search: string = ''): Observable<any> {
    var params = new HttpParams();
    params = params.append('search', search);
    if (serviceId) {
      params = params.append('serviceId', serviceId);
    }
    return this.httpClient.get<QuestionFilter>(`${this.baseUrl}/getAllFilterByServiceId`, { params });
  }
  getAllQuestion(page: number, size: number, search: string = ''): Observable<any> {
    var params = new HttpParams();
    params = params.append('page', page);
    params = params.append('size', size);
    params = params.append('search', search);
    return this.httpClient.get<QuestionFilter>(`${this.baseUrl}/getAll`, { params, observe: 'response' });
  }
  getQuestion(id: number): Observable<any> {
    return this.httpClient.get<Questions>(`${this.baseUrl}/${id}`);
  }
  addQuestion(question: ReqQuestion): Observable<any> {
    return this.httpClient.post<Questions>(this.baseUrl, question);
  }
  updateQuestion(question: ReqQuestion): Observable<any> {
    return this.httpClient.put<Questions>(this.baseUrl + `/${question.id}`, question);
  }
  deleteQuestion(id: number): Observable<any> {
    return this.httpClient.delete<boolean>(this.baseUrl + `/${id}`);
  }
}
