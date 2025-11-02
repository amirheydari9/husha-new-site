import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GuidelinePanelRoutingModule } from './guideline-panel-routing.module';
import { GuidelinePanelComponent } from './guideline-panel.component';
import { GuidelineFormComponent } from './guideline-form/guideline-form.component';
import { NgxPaginationModule } from 'ngx-pagination';
// import { ClientSharedModule } from 'src/app/shared/shared.module';
import { ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { CKEditorModule } from 'ckeditor4-angular';
import { DocumentComponent } from './document/document.component';
import {ClientSharedModule} from '../../../../shared/shared.module';


@NgModule({
  declarations: [
    GuidelinePanelComponent,
    GuidelineFormComponent,
    DocumentComponent
  ],
  imports: [
    CommonModule,
    GuidelinePanelRoutingModule,
    NgxPaginationModule,
    ClientSharedModule,
    ReactiveFormsModule,
    CKEditorModule,
    NgSelectModule,
  ]
})
export class GuidelinePanelModule { }
