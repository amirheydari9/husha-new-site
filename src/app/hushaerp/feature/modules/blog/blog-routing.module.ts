import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {BlogMainComponent} from './blog-main/blog-main.component';
import {BlogDetailsComponent} from './blog-details/blog-details.component';

const routes: Routes = [
  {path: '' , component: BlogMainComponent},
  {path: ':id' , component: BlogDetailsComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BlogRoutingModule { }
