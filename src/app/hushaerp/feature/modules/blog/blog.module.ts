import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogRoutingModule } from './blog-routing.module';
import { BlogMainComponent } from './blog-main/blog-main.component';
import { TranslateModule } from '@ngx-translate/core';
import { BlogDetailsComponent } from './blog-details/blog-details.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { ClientSharedModule } from 'src/app/shared/shared.module';
import {ClientSharedModule} from "../../../../shared/shared.module";

@NgModule({
  declarations: [BlogMainComponent, BlogDetailsComponent],
    imports: [
        CommonModule,
        BlogRoutingModule,
        TranslateModule,
        NgxPaginationModule,
        ClientSharedModule,
        ClientSharedModule,
    ]
})
export class BlogModule { }
