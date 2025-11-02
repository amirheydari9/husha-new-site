import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryServicePanelRoutingModule } from './category-service-panel-routing.module';
import { CategoryServicePanelComponent } from './category-service-panel/category-service-panel.component';
import { AddCategoryServiceComponent } from './add-category-service/add-category-service.component';
import { EditCategoryServiceComponent } from './edit-category-service/edit-category-service.component';
import { FormCatgoryComponent } from './form-catgory/form-catgory.component';
import { ReactiveFormsModule } from '@angular/forms';
import {ClientSharedModule} from '../../../../shared/shared.module';

@NgModule({
  declarations: [CategoryServicePanelComponent, AddCategoryServiceComponent, EditCategoryServiceComponent, FormCatgoryComponent],
    imports: [
        CommonModule,
        CategoryServicePanelRoutingModule,
        ClientSharedModule,
        ReactiveFormsModule
    ]
})
export class CategoryServicePanelModule { }
