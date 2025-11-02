import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {BlogRoutingModule} from './blog-routing.module';
import {BlogMainComponent} from './blog-main/blog-main.component';
import {TranslateModule} from '@ngx-translate/core';
import {BlogDetailsComponent} from './blog-details/blog-details.component';
import {ClientSharedModule} from '../../../../shared/shared.module';
import {NgxPaginationModule} from 'ngx-pagination';

@NgModule({
  declarations: [BlogMainComponent, BlogDetailsComponent],
  imports: [
    CommonModule,
    BlogRoutingModule,
    TranslateModule,
    NgxPaginationModule,
    ClientSharedModule,
  ]
})
export class BlogModule {
}
