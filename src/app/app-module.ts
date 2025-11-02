import {NgModule, provideBrowserGlobalErrorListeners} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';

import {AppRoutingModule} from './app-routing-module';
import {App} from './app';
import {TranslateLoader, TranslateModule, TranslateService, TranslateStore} from '@ngx-translate/core';
import {HTTP_INTERCEPTORS, HttpClient} from '@angular/common/http';
import {TranslateHttpLoader} from '@ngx-translate/http-loader';
import {AuthInterceptor} from './blocks/interceptor/auth.interceptor';
import {ClientSharedModule} from './shared/shared.module';
import {ClientCoreModule} from './core/core.module';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {provideNgxWebstorage, withLocalStorage, withNgxWebstorageConfig, withSessionStorage} from 'ngx-webstorage';
import {JhiMainComponent, PageRibbonComponent} from './layouts';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, '/assets/i18n/', '.json');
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
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: (HttpLoaderFactory),
        deps: [HttpClient]
      }
    }),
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
    )
  ],
  bootstrap: [App]
})
export class AppModule {
}
