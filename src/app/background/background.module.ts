import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BackgroundComponent } from './background/background.component';
import { SecondBackgroundComponent } from './second-background/second-background.component';


const DECLARATIONS = [BackgroundComponent, SecondBackgroundComponent];
@NgModule({
  declarations: [DECLARATIONS],
  imports: [
    CommonModule
  ],
  exports: [
    DECLARATIONS
  ]
})
export class BackgroundModule { }
