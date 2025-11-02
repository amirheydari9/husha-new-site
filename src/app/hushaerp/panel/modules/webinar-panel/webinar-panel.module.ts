import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { WebinarPanelRoutingModule } from './webinar-panel-routing.module';
import { WebinarPanelComponent } from './webinar-panel.component';
import { ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { CKEditorModule } from 'ckeditor4-angular';
import { NgxPaginationModule } from 'ngx-pagination';
import { WebinarFormComponent } from './webinar-form/webinar-form.component';
import {ClientSharedModule} from '../../../../shared/shared.module';
// import { DpDatePickerModule } from 'ng2-jalali-date-picker';


@NgModule({
  declarations: [
    WebinarPanelComponent,
    WebinarFormComponent
  ],
  imports: [
    CommonModule,
    WebinarPanelRoutingModule,
    NgxPaginationModule,
    ClientSharedModule,
    ReactiveFormsModule,
    CKEditorModule,
    NgSelectModule,
    // DpDatePickerModule
  ]
})
export class WebinarPanelModule { }
