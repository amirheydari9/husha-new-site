import { Component, OnInit } from '@angular/core';
import {environment} from '../../../../environments/environment';
// import { environment } from 'src/environments/environment';

@Component({
    selector: 'app-backgeround-site',
    templateUrl: './backgeround-site.component.html',
    styleUrls: ['./backgeround-site.component.scss'],
    standalone: false
})
export class BackgeroundSiteComponent implements OnInit {
  imageCdnUrl = environment.CDN + 'svg/';
  constructor() { }

  ngOnInit(): void {
  }

}
