import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SweetAlert2Service } from '../../services/sweet-alert2.service';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { Base } from '../../models/base';
import {environment} from '../../../../../environments/environment';
import {TokenService} from '../../../../core/auth/token.service';
// import { TokenService } from 'src/app/core/auth/token.service';
// import { environment } from 'src/environments/environment';

@Component({
    selector: 'jhi-footer',
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.scss'],
    standalone: false
})
export class FooterComponent implements OnInit, OnDestroy {
  imageCdnUrl = environment.CDN + 'png/';
  @Input() rightDir: boolean;
  subs1: Subscription;
  subs3: Subscription;
  sweetAlertData: Base;
  constructor(private router: Router, private tokenService: TokenService,
    private translate: TranslateService,
    private sweetAlert: SweetAlert2Service) { }

  ngOnInit(): void {
    this.subs1 = this.translate.onLangChange.subscribe(() => {
      this.getMessages();
    });
  }

  getMessages() {
    this.subs3 = this.translate.get('modules.sweetAlert.loginUser').subscribe(data => this.sweetAlertData = data);
  }

  isAuthenticated() {
    return this.tokenService.getToken();
  }
  service(event: number) {
    this.router.navigate(['services'], { queryParams: { cateId: event } });
  }

  cooperaion(id: number) {
    if (this.isAuthenticated()) {
      this.router.navigate(['/cooperation', id]);
    } else {
      this.sweetAlert.customAlert({
        title: this.sweetAlertData.title,
        text: this.sweetAlertData.text,
        icon: 'warning',
        showCancelButton: false,
        confirmButtonText: this.sweetAlertData.confirmButton,
      }).then((result:any) => {
        if (result.value) {
          this.router.navigate(['/signin']);

        }
      });
    }
  }

  ngOnDestroy() {
    this.subs1?.unsubscribe();
    this.subs3?.unsubscribe();
  }
  // open() {
  //   window.open("https://logo.samandehi.ir/Verify.aspx?id=235411&p=uiwkxlaodshwaodsrfthrfth", "Popup", "toolbar=no, scrollbars=no, location=no, statusbar=no, menubar=no, resizable=0, width=450, height=630, top=30")
  // }
}
