import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GuidelineFormComponent } from './guideline-form/guideline-form.component';
import { GuidelinePanelComponent } from './guideline-panel.component';

const routes: Routes = [
  { path: '', component: GuidelinePanelComponent },
  { path: 'action', component: GuidelineFormComponent },
  { path: 'action/:id', component: GuidelineFormComponent },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GuidelinePanelRoutingModule { }
