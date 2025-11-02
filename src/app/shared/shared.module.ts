import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NgbDateAdapter } from '@ng-bootstrap/ng-bootstrap';
import { NgbDateMomentAdapter } from './util/datepicker-adapter';
// import { ClientSharedLibsModule, ClientSharedCommonModule, JhiLoginModalComponent, HasAnyAuthorityDirective } from './';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ClientSharedLibsModule } from './shared-libs.module';
import { ClientSharedCommonModule } from './shared-common.module';
import { BackgeroundSiteComponent } from './components/backgeround-site/backgeround-site.component';
import { PostListComponent } from './components/post-list/post-list.component';
import { PostDetailsComponent } from './components/post-details/post-details.component';
import {NgxPaginationModule} from 'ngx-pagination';
import {TranslateModule} from '@ngx-translate/core';
// import {PersianDate} from './util/converDatePersian';
import { PipeModule } from './pipe/pipe.module';

@NgModule({
  imports: [ClientSharedLibsModule, ClientSharedCommonModule,
    ReactiveFormsModule,
    TranslateModule,PipeModule,
    //  AngularEditorModule,
    RouterModule, NgxPaginationModule],
    declarations: [
        BackgeroundSiteComponent,
        PostListComponent,
        PostDetailsComponent,
        // PersianDate
    ],
    providers: [{
        provide: NgbDateAdapter,
        useClass: NgbDateMomentAdapter
    }
    ],
  exports: [
    ClientSharedCommonModule,
    BackgeroundSiteComponent,
    PostListComponent,
    PostDetailsComponent,
    // PersianDate,
    PipeModule
  ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ClientSharedModule { }
