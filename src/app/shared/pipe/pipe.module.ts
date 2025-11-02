import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JalaliPipe } from './jalaliPipe.pipe';

const DECLERATION = [JalaliPipe];

@NgModule({
  declarations: [DECLERATION],
  imports: [
    CommonModule
  ],
  exports: [DECLERATION]
})
export class PipeModule { }
