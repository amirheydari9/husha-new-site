import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MainComponent } from './components/main/main.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: '', component: MainComponent,
    children: [
      { path: 'home', loadChildren: () => import(`./modules/home/home.module`).then(m => m.HomeModule) },
      { path: 'signin', loadChildren: () => import(`./modules/security/security.module`).then(m => m.SecurityModule) },
      { path: 'blog', loadChildren: () => import(`./modules/blog/blog.module`).then(m => m.BlogModule) },
      { path: 'services', loadChildren: () => import(`./modules/cloud-service/cloud-service.module`).then(m => m.CloudServiceModule) },
      { path: 'basket', loadChildren: () => import(`./modules/basket/basket.module`).then(m => m.BasketModule) },
      { path: 'questions', loadChildren: () => import(`./modules/questions/questions.module`).then(m => m.QuestionsModule) },
      { path: 'cooperation', loadChildren: () => import(`./modules/cooperation/cooperation.module`).then(m => m.CooperationModule) },
      { path: 'about', loadChildren: () => import(`./modules/about-us/about-us.module`).then(m => m.AboutUsModule) },
      { path: 'terms', loadChildren: () => import(`./modules/terms/terms.module`).then(m => m.TermsModule) },
      { path: 'webinar', loadChildren: () => import(`./modules/webinar/webinar.module`).then(m => m.WebinarModule) },
      { path: 'guideline', loadChildren: () => import('./modules/guideline/guideline.module').then(m => m.GuidelineModule) }
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FeatureRoutingModule { }
