import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {CooperationMainComponent} from './cooperation-main/cooperation-main.component';
import {CooperationDetailsComponent} from './cooperation-details/cooperation-details.component';
import {AuthGuard} from '../../../../core/auth/auth-guard';

const routes: Routes = [
  {path: '' , component: CooperationMainComponent},
  {path: ':id' , component: CooperationDetailsComponent , canActivate: [AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CooperationRoutingModule { }
