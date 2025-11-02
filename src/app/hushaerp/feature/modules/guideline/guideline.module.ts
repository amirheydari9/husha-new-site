import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GuidelineRoutingModule } from './guideline-routing.module';
import { GuidelineComponent } from './guideline.component';
import { GuidelineDetailsComponent } from './guideline-details/guideline-details.component';
import {ClientSharedModule} from '../../../../shared/shared.module';
import {NgxPaginationModule} from 'ngx-pagination';
import {TranslateModule} from '@ngx-translate/core';


@NgModule({
  declarations: [
    GuidelineComponent,
    GuidelineDetailsComponent
  ],
  imports: [
    CommonModule,
    GuidelineRoutingModule,
    ClientSharedModule,
    NgxPaginationModule,
    TranslateModule
  ]
})
export class GuidelineModule { }
