import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {CloudServiceMainComponent} from './cloud-service-main/cloud-service-main.component';
import {CloudServiceDetailsMainComponent} from './cloud-service-details-main/cloud-service-details-main.component';

const routes: Routes = [
  {path: '' , component: CloudServiceMainComponent},
  {path: ':id', component: CloudServiceDetailsMainComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CloudServiceRoutingModule { }
