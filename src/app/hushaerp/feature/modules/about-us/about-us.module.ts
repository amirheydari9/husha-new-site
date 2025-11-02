import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AboutUsRoutingModule} from './about-us-routing.module';
import {AboutUsComponent} from './about-us/about-us.component';
import {ClientSharedModule} from '../../../../shared/shared.module';
import {FeatureModule} from '../../feature.module';

@NgModule({
  declarations: [AboutUsComponent],
    imports: [
        CommonModule,
        AboutUsRoutingModule,
      FeatureModule,
        ClientSharedModule
    ]
})
export class AboutUsModule { }
