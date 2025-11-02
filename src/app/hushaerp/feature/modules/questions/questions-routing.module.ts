import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {QuestionsMainComponent} from './questions-main/questions-main.component';

const routes: Routes = [
  {path: '' , component: QuestionsMainComponent},
  {path: ':serviceId' , component: QuestionsMainComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QuestionsRoutingModule { }
