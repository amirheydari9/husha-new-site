import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WebinarComponent } from './webinar.component';
import { WebinarDetailsComponent } from './webinar-details/webinar-details.component';

const routes: Routes = [
  { path: '', component: WebinarComponent },
  { path: ':id', component: WebinarDetailsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WebinarRoutingModule { }
