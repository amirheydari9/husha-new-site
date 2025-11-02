import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CategoryServicePanelComponent } from 'src/app/hushaerp/panel/modules/category-service-panel/category-service-panel/category-service-panel.component';
import { AddCategoryServiceComponent } from 'src/app/hushaerp/panel/modules/category-service-panel/add-category-service/add-category-service.component';
import { EditCategoryServiceComponent } from 'src/app/hushaerp/panel/modules/category-service-panel/edit-category-service/edit-category-service.component';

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
