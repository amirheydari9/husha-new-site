import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {WebinarRoutingModule} from './webinar-routing.module';
import {WebinarComponent} from './webinar.component';
import {WebinarDetailsComponent} from './webinar-details/webinar-details.component';
import {ClientSharedModule} from '../../../../shared/shared.module';
import {TranslateModule} from '@ngx-translate/core';
import {NgxPaginationModule} from 'ngx-pagination';


@NgModule({
  declarations: [
    WebinarComponent,
    WebinarDetailsComponent
  ],
  imports: [
    CommonModule,
    WebinarRoutingModule,
    ClientSharedModule,
    NgxPaginationModule,
    TranslateModule,
  ]
})
export class WebinarModule {
}
