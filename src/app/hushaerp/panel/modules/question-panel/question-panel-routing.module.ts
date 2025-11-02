import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { QuestionFormComponent } from './question-form/question-form.component';
import { QuestionPanelComponent } from './question-panel.component';

const routes: Routes = [
  { path: '', component: QuestionPanelComponent },
  { path: 'action', component: QuestionFormComponent },
  { path: 'action/:id', component: QuestionFormComponent },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QuestionPanelRoutingModule { }
