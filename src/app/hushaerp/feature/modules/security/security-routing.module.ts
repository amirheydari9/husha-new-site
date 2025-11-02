import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ActiveCodeComponent } from './active-code/active-code.component';

const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      new Promise(
        () => (window.location.href = 'https://my.hushaerp.com/signin')
      ),
  },
  { path: 'active-code', component: ActiveCodeComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SecurityRoutingModule {}
