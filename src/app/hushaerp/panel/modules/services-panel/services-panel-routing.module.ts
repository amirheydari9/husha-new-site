import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {AddServiceComponent} from './add-service/add-service.component';
import {EditServiceComponent} from './edit-service/edit-service.component';
import { ServicesPanelComponent } from 'src/app/hushaerp/panel/modules/services-panel/services-panel/services-panel.component';

const routes: Routes = [
  {path: '' , component: ServicesPanelComponent},
  {path: 'add-service' , component: AddServiceComponent},
  {path: 'edit-service/:id' , component: EditServiceComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ServicesPanelRoutingModule { }
