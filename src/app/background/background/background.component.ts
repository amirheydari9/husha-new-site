import { Component, OnInit } from '@angular/core';
import {environment} from '../../../environments/environment';

@Component({
    selector: 'jhi-background',
    templateUrl: './background.component.html',
    styles: [],
    standalone: false
})
export class BackgroundComponent implements OnInit {
  imageCdnUrl = environment.CDN + 'svg/';
  constructor() { }

  ngOnInit(): void {
  }

}
