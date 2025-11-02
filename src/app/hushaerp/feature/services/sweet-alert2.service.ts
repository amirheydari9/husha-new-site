import { Injectable } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Injectable({
  providedIn: 'root'
})
export class SweetAlert2Service {

  swalCustom;
  videoSwall;
  swalCustomSecond;

  constructor() {

    this.videoSwall = Swal.mixin({
      padding: '0px',
      width: '950px'
    });
    this.swalCustom = Swal.mixin({
      showClass: {
        popup: 'animate__animated animate__fadeInDown'
      },
      hideClass: {
        popup: 'animate__animated animate__fadeOutUp'
      },
      customClass: {
        confirmButton: 'btn px-3-custom text-white',
        cancelButton: 'btn  btn-light text-white'
      },
      padding: '1.2em',
    });
    this.swalCustomSecond = Swal.mixin({
      showConfirmButton: false,
      padding: '1.2em',
    });
  }

  customAlert(configObject) {
    return this.swalCustom.fire(configObject);
  }

  videoAlert(configObject) {
    return this.videoSwall.fire(configObject);
  }

  successAlert(title, message) {
    return this.swalCustomSecond.fire(title, message, 'success');
  }

  warningAlert(title, message) {
    return this.swalCustomSecond.fire(title, message, 'warning');
  }

  errorAlert(title, message) {
    return this.swalCustomSecond.fire(title, message, 'error');
  }
}
