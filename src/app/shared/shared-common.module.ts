import { NgModule } from '@angular/core';
import {ClientSharedLibsModule} from './shared-libs.module';
import {JhiAlertComponent} from './alert/alert.component';
import {JhiAlertErrorComponent} from './alert/alert-error.component';

// import { ClientSharedLibsModule, JhiAlertComponent, JhiAlertErrorComponent } from './';
// import { ClientSharedLibsModule } from 'src/app/shared/shared-libs.module';
// import { JhiAlertComponent } from 'src/app/shared/alert/alert.component';
// import { JhiAlertErrorComponent } from 'src/app/shared/alert/alert-error.component';

@NgModule({
    imports: [ClientSharedLibsModule],
    declarations: [
        JhiAlertComponent,
        JhiAlertErrorComponent,
        // jqxMenuComponent
    ],
    exports: [
        ClientSharedLibsModule,
        JhiAlertComponent,
        JhiAlertErrorComponent,
    ]
})
export class ClientSharedCommonModule {
}
