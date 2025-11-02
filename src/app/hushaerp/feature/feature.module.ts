import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FeatureRoutingModule} from './feature-routing.module';
import {MainComponent} from './components/main/main.component';
import {NavbarComponent} from './components/navbar/navbar.component';
import {FooterComponent} from './components/footer/footer.component';
import {ConfigService} from './services/config.service';
import {TranslateModule} from '@ngx-translate/core';
import {NotFoundComponent} from './components/not-found/not-found.component';
import {ClientSharedModule} from '../../shared/shared.module';
import {RouterLink} from '@angular/router';


@NgModule({
  declarations: [MainComponent, NavbarComponent, FooterComponent, NotFoundComponent],
  imports: [
    CommonModule,
    FeatureRoutingModule,
    TranslateModule,
    ClientSharedModule,
    RouterLink
  ],
  providers: [ConfigService]
})
export class FeatureModule {
}
