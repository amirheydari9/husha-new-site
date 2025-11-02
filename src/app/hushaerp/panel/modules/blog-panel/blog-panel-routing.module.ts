import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {AddBlogComponent} from './add-blog/add-blog.component';
import {BlogPanelComponent} from './blog-panel/blog-panel.component';
import {EditBlogComponent} from './edit-blog/edit-blog.component';

const routes: Routes = [
  {path: '' , component: BlogPanelComponent},
  {path: 'add-blog' , component: AddBlogComponent},
  {path: 'edit-blog/:id' , component: EditBlogComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BlogPanelRoutingModule { }
