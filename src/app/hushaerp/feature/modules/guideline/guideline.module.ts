import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GuidelineRoutingModule } from './guideline-routing.module';
import { GuidelineComponent } from './guideline.component';
import { ClientSharedModule } from 'src/app/shared/shared.module';
import { NgxPaginationModule } from 'ngx-pagination';
import { TranslateModule } from '@ngx-translate/core';
import { GuidelineDetailsComponent } from './guideline-details/guideline-details.component';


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
