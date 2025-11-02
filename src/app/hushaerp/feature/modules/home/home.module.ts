import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home/home.component';
import { HomeMainComponent } from './home-main/home-main.component';
import {NgxUsefulSwiperModule} from 'ngx-useful-swiper';
import {TranslateModule} from '@ngx-translate/core';
import {ClientSharedModule} from '../../../../shared/shared.module';
import { BackgroundModule } from '../../../../background/background.module';


@NgModule({
  declarations: [HomeComponent, HomeMainComponent ],
  imports: [
    CommonModule,
    HomeRoutingModule,
    NgxUsefulSwiperModule,
    TranslateModule,
    ClientSharedModule,
    BackgroundModule
  ]
})
export class HomeModule { }
