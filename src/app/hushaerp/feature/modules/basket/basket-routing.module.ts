import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {BasketMainComponent} from './basket-main/basket-main.component';

const routes: Routes = [
  {path: '' , component: BasketMainComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BasketRoutingModule { }
