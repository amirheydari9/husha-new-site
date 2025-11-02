import {Component, OnInit} from '@angular/core';
import {AdminLoginService} from '../../services/admin-login.service';
import {Router} from '@angular/router';
import {SweetAlert2Service} from '../../../feature/services/sweet-alert2.service';

@Component({
    selector: 'jhi-main-second',
    templateUrl: './main.component.html',
    styleUrls: ['./main.component.scss'],
    standalone: false
})
export class MainComponent implements OnInit {

  constructor(private logoutService: AdminLoginService , private router: Router , private sweetAlert: SweetAlert2Service) { }

  ngOnInit(): void {
  }

  openNav() {
    document.getElementById('mySidenav').style.width = '250px';
    // document.getElementById('main-content').style.marginRight = '250px';
  }

  closeNav() {
    document.getElementById('mySidenav').style.width = '0';
    // document.getElementById('main-content').style.marginRight = '0';
  }

  // logOut() {
  //   this.sweetAlert.customAlert({
  //     text: 'میخواهید خارج شوید ؟',
  //     icon: 'warning',
  //     showCancelButton: true,
  //     confirmButtonColor: '#3085d6',
  //     cancelButtonColor: '#d33',
  //     confirmButtonText: 'بله',
  //     cancelButtonText: 'خیر'
  //   }).then(result => {
  //     if (result.value) {
  //       this.logoutService.logout().then(() => this.router.navigate(['/login-admin']));
  //     }
  //   });
  // }
}
