import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WebinarFormComponent } from './webinar-form/webinar-form.component';
import { WebinarPanelComponent } from './webinar-panel.component';

const routes: Routes = [
  { path: '', component: WebinarPanelComponent },
  { path: 'action', component: WebinarFormComponent },
  { path: 'action/:id', component: WebinarFormComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WebinarPanelRoutingModule { }
