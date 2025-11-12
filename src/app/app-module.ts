import {CUSTOM_ELEMENTS_SCHEMA, Injectable, NgModule, provideBrowserGlobalErrorListeners} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';

import {AppRoutingModule} from './app-routing-module';
import {App} from './app';
import {provideTranslateService, TranslateLoader, TranslateService, TranslateStore} from '@ngx-translate/core';
import {HTTP_INTERCEPTORS, HttpClient} from '@angular/common/http';
import {AuthInterceptor} from './blocks/interceptor/auth.interceptor';
import {ClientSharedModule} from './shared/shared.module';
import {ClientCoreModule} from './core/core.module';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {provideNgxWebstorage, withLocalStorage, withNgxWebstorageConfig, withSessionStorage} from 'ngx-webstorage';
import {JhiMainComponent, PageRibbonComponent} from './layouts';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import {Observable, of} from 'rxjs';
import enTranslations from '../assets/i18n/en.json';
import faTranslations from '../assets/i18n/fa.json';

@Injectable()
export class JsonFileLoader implements TranslateLoader {
  private translations: { [key: string]: any } = {
    'fa': faTranslations,
    'en': enTranslations,
  };

  getTranslation(lang: string): Observable<any> {
    const translation = this.translations['fa'];
    if (translation) {
      return of(translation);
    }
    return of({});
  }
}

@NgModule({
  declarations: [
    App,
    JhiMainComponent,
    PageRibbonComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ClientSharedModule,
    ClientCoreModule,
    BrowserAnimationsModule,
    NgbModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    },
    TranslateService,
    TranslateStore,
    provideNgxWebstorage(
      withNgxWebstorageConfig({separator: '-', prefix: 'jhi'}),
      withLocalStorage(),
      withSessionStorage()
    ),
    provideTranslateService({
      loader: {
        provide: TranslateLoader,
        useClass: JsonFileLoader,
        deps: [HttpClient],
      }
    })
  ],
  bootstrap: [App],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppModule {
}
