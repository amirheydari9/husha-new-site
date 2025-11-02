import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  constructor(private translateService: TranslateService) {
  }
  get(key: string, param?: object) {
    let res;
    if (param) {
      res = this.translateService.instant(key, param);
      // this.translateService.get(key, param).subscribe(data => {
      //   res = data;
      // });
    } else {
      res = this.translateService.instant(key);

      // this.translateService.get(key).subscribe(data => {
      //   res = data;
      // });
    }
    return res;
  }

}
