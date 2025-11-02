import {Component, signal} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('husha-new-site');

  constructor(private translateService: TranslateService) {

  }

  ngOnInit(): void {
    this.translateService.addLangs(['fa', 'en']);

  }

}
