import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogPanelRoutingModule } from './blog-panel-routing.module';
import { BlogPanelComponent } from './blog-panel/blog-panel.component';
import { AddBlogComponent } from './add-blog/add-blog.component';
import { EditBlogComponent } from './edit-blog/edit-blog.component';
import { FormBlogComponent } from './form-blog/form-blog.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { CKEditorModule } from 'ckeditor4-angular';
import { NgSelectModule } from '@ng-select/ng-select';
import {ClientSharedModule} from '../../../../shared/shared.module';

@NgModule({
  declarations: [BlogPanelComponent, AddBlogComponent, EditBlogComponent, FormBlogComponent],
  imports: [
    CommonModule,
    BlogPanelRoutingModule,
    ClientSharedModule,
    ReactiveFormsModule,
    NgxPaginationModule,
    CKEditorModule,
    NgSelectModule,
    FormsModule,
  ],
  // exports: [PersianDate]
})
export class BlogPanelModule { }
