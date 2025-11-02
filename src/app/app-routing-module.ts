import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {NotFoundComponent} from './hushaerp/feature/components/not-found/not-found.component';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import(`./hushaerp/feature/feature.module`).then(m => m.FeatureModule)
  },
  {
    path: 'panel',
    loadChildren: () => import(`./hushaerp/panel/panel.module`).then(m => m.PanelModule)
  },
  {path: '**', component: NotFoundComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
