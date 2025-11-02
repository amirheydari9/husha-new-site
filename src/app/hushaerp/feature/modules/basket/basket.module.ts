import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BasketRoutingModule } from './basket-routing.module';
import { BasketMainComponent } from './basket-main/basket-main.component';
import { BasketComponent } from './basket/basket.component';
import {TranslateModule} from '@ngx-translate/core';

@NgModule({
  declarations: [BasketMainComponent, BasketComponent],
  imports: [
    CommonModule,
    BasketRoutingModule,
    TranslateModule
  ]
})
export class BasketModule { }
