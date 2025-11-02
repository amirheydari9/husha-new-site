import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GuidelineDetailsComponent } from './guideline-details/guideline-details.component';
import { GuidelineComponent } from './guideline.component';

const routes: Routes = [
  { path: '', component: GuidelineComponent },
  { path: ':id', component: GuidelineDetailsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GuidelineRoutingModule { }
