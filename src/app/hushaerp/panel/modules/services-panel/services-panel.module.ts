import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServicesPanelRoutingModule } from './services-panel-routing.module';
import { ServicesPanelComponent } from './services-panel/services-panel.component';
import { AddServiceComponent } from './add-service/add-service.component';
import { EditServiceComponent } from './edit-service/edit-service.component';
// import { MatTableModule } from '@angular/material/table';
// import { MatPaginatorModule } from '@angular/material/paginator';
import { FormServiceComponent } from './form-service/form-service.component';
import { ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { CKEditorModule } from 'ckeditor4-angular';
import { NgSelectModule } from '@ng-select/ng-select';
import {ClientSharedModule} from '../../../../shared/shared.module';

@NgModule({
  declarations: [ServicesPanelComponent, AddServiceComponent, EditServiceComponent, FormServiceComponent],
    imports: [
        CommonModule,
        ServicesPanelRoutingModule,
        ClientSharedModule,
        ReactiveFormsModule,
        NgxPaginationModule,
        CKEditorModule,
        NgSelectModule
    ]
})
export class ServicesPanelModule { }
