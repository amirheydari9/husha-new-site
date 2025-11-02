import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CloudServiceRoutingModule } from './cloud-service-routing.module';
import { CloudServiceMainComponent } from './cloud-service-main/cloud-service-main.component';
import { CloudServiceComponent } from './cloud-service/cloud-service.component';
import { CloudServiceDetailsComponent } from './cloud-service-details/cloud-service-details.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { CloudServiceDetailsMainComponent } from './cloud-service-details-main/cloud-service-details-main.component';
// import {DpDatePickerModule} from 'ng2-jalali-date-picker';
import { BackgroundModule } from '../../../../background/background.module';
import {TranslateModule} from '@ngx-translate/core';
import {RouterLink} from '@angular/router';

@NgModule({
  declarations: [CloudServiceMainComponent, CloudServiceComponent, CloudServiceDetailsComponent, CloudServiceDetailsMainComponent],
  imports: [
    CommonModule,
    CloudServiceRoutingModule,
    TranslateModule,
    ReactiveFormsModule,
    FormsModule,
    // DpDatePickerModule,
    BackgroundModule,
    RouterLink
  ]
})
export class CloudServiceModule { }
