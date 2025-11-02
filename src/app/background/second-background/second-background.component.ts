import { Component, OnInit } from '@angular/core';
import {environment} from '../../../environments/environment';

@Component({
    selector: 'app-second-background',
    templateUrl: './second-background.component.html',
    styleUrls: ['./second-background.component.scss'],
    standalone: false
})
export class SecondBackgroundComponent implements OnInit {
  imageCdnUrl = environment.CDN + 'svg/';

  constructor() { }

  ngOnInit(): void {
  }

}
