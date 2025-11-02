import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddBlogComponent } from 'src/app/hushaerp/panel/modules/blog-panel/add-blog/add-blog.component';
import { EditBlogComponent } from 'src/app/hushaerp/panel/modules/blog-panel/edit-blog/edit-blog.component';
import { BlogPanelComponent } from 'src/app/hushaerp/panel/modules/blog-panel/blog-panel/blog-panel.component';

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
