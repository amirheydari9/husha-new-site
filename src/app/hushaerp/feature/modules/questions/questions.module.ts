import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { QuestionsRoutingModule } from './questions-routing.module';
import { QuestionsMainComponent } from './questions-main/questions-main.component';
import { QuestionsComponent } from './questions/questions.component';
import {TranslateModule} from '@ngx-translate/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

@NgModule({
  declarations: [QuestionsMainComponent, QuestionsComponent],
  imports: [
    CommonModule,
    QuestionsRoutingModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
  ]
})
export class QuestionsModule { }
