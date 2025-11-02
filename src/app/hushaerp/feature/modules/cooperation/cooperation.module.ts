import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CooperationRoutingModule } from './cooperation-routing.module';
import { CooperationMainComponent } from './cooperation-main/cooperation-main.component';
import { CooperationComponent } from './cooperation/cooperation.component';
import { CooperationDetailsComponent } from './cooperation-details/cooperation-details.component';
import {ClientSharedModule} from '../../../../shared/shared.module';
import {TranslateModule} from '@ngx-translate/core';
import {ReactiveFormsModule} from '@angular/forms';


@NgModule({
  declarations: [CooperationMainComponent, CooperationComponent, CooperationDetailsComponent],
    imports: [
        CommonModule,
        CooperationRoutingModule,
        ClientSharedModule,
        TranslateModule,
        ReactiveFormsModule
    ]
})
export class CooperationModule { }
