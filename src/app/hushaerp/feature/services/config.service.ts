import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable, Subject} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {pluck} from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  configs: Subject<any>;
  // backendUrl = '/assets/config/i18n/fa.json';
  constructor(private http: HttpClient) {
    this.configs = new BehaviorSubject({});
    this.loadCaptions();
  }

  loadCaptions() {
    // this.http.get(this.backendUrl).subscribe(data => this.configs.next(data));

  }

  public getConfigs(comoponentName: string): Observable<any> {
    return this.configs.pipe(pluck(...comoponentName.split('.')));
  }
}
