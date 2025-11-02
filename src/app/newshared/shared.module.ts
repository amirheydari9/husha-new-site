import {NgModule} from '@angular/core';
import {SharedNewLibsModule} from './shared-libs.module';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './services/auth.interceptor';
import { LanguageService } from './services/language.service';
import { DirectionService } from './services/direction.service';
import {AuthGuard} from '../core/auth/auth-guard';

@NgModule({
    declarations: [
    ],
    imports: [
        SharedNewLibsModule
    ],
    exports: [
        SharedNewLibsModule,
    ],
    providers: [
        AuthGuard,
        LanguageService,
        DirectionService,
        {provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true}
    ]
})
export class SharedNewModule {
}
