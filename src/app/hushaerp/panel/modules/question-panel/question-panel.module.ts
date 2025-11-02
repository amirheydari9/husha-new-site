import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { QuestionPanelRoutingModule } from './question-panel-routing.module';
import { QuestionPanelComponent } from './question-panel.component';
import { TranslateModule } from '@ngx-translate/core';
import { NgxPaginationModule } from 'ngx-pagination';
import { QuestionFormComponent } from './question-form/question-form.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { CKEditorModule } from 'ckeditor4-angular';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    QuestionPanelComponent,
    QuestionFormComponent
  ],
  imports: [
    CommonModule,
    QuestionPanelRoutingModule,
    NgxPaginationModule,
    TranslateModule,
    NgSelectModule,
    CKEditorModule,
    ReactiveFormsModule
  ]
})
export class QuestionPanelModule { }
