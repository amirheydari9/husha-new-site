import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
    imports: [
        NgbModule,
        // NgJhipsterModule.forRoot({
        //     // set below to true to make alerts look like toast
        //     alertAsToast: false
        // }),
    ],
    exports: [FormsModule, CommonModule, NgbModule]
})
export class ClientSharedLibsModule {}
