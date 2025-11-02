import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthGuard } from 'src/app/core/auth/auth-guard';
import { MainComponent } from './components/main/main.component';
import { WebinarPanelModule } from './modules/webinar-panel/webinar-panel.module';

const routes: Routes = [
  { path: '', redirectTo: 'services', pathMatch: 'full' },
  {
    path: '', component: MainComponent,
    // data: {
    //   authorities: ['ROLE_ADMIN']
    // },
    canActivate: [AuthGuard],
    children: [
      { path: 'services', loadChildren: () => import(`./modules/services-panel/services-panel.module`).then(m => m.ServicesPanelModule), canLoad: [AuthGuard] },
      { path: 'blog', loadChildren: () => import(`./modules/blog-panel/blog-panel.module`).then(m => m.BlogPanelModule), canLoad: [AuthGuard] },
      { path: 'guideline', loadChildren: () => import('./modules/guideline-panel/guideline-panel.module').then(m => m.GuidelinePanelModule) },
      { path: 'webinar', loadChildren: () => import('./modules/webinar-panel/webinar-panel.module').then(m => m.WebinarPanelModule) },
      { path: 'question', loadChildren: () => import('./modules/question-panel/question-panel.module').then(m => m.QuestionPanelModule) },
      { path: 'category-service', loadChildren: () => import(`./modules/category-service-panel/category-service-panel.module`).then(m => m.CategoryServicePanelModule), canLoad: [AuthGuard] },
      { path: 'webinar', loadChildren: () => import('./modules/webinar-panel/webinar-panel.module').then(m => m.WebinarPanelModule) },

    ],
  },];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PanelRoutingModule { }
