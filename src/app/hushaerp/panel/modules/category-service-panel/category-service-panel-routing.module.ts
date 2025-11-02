import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {CategoryServicePanelComponent} from './category-service-panel/category-service-panel.component';
import {AddCategoryServiceComponent} from './add-category-service/add-category-service.component';
import {EditCategoryServiceComponent} from './edit-category-service/edit-category-service.component';

const routes: Routes = [
  {path: '' , component: CategoryServicePanelComponent},
  {path: 'add-category' , component: AddCategoryServiceComponent},
  {path: 'edit-category/:id' , component: EditCategoryServiceComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CategoryServicePanelRoutingModule { }
