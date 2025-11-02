import { Component, OnInit } from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {LanguageService} from '../../services/language.service';

@Component({
    selector: 'jhi-not-found',
    templateUrl: './not-found.component.html',
    styleUrls: ['./not-found.component.scss'],
    standalone: false
})
export class NotFoundComponent implements OnInit {
  selectedLanguage: string;

  constructor(private translateService: TranslateService , private languageService: LanguageService) {
    this.languageService.currentLanguage.subscribe(data => this.selectedLanguage = data);
    this.translateService.setDefaultLang(this.selectedLanguage);
  }
  ngOnInit(): void {

  }

}
