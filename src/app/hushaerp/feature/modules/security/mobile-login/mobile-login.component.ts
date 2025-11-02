import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { SessionStorageService } from 'ngx-webstorage';
import {AuthService} from '../../../../../core/auth/auth.service';
import {WEB_STORAGE} from '../../../../../public/web-storage';
// import { AuthService } from 'src/app/core/auth/auth.service';
// import { WEB_STORAGE } from 'src/app/public/web-storage';

@Component({
    selector: 'app-mobile-login',
    templateUrl: './mobile-login.component.html',
    styleUrls: ['./mobile-login.component.scss'],
    standalone: false
})
export class MobileLoginComponent implements OnInit {
  @Input() rightDir: boolean = false;
  formGroup!: FormGroup;
  isSubmit = false;
  theme = 'bootstrap'; // this.themeService.getTheme();
  constructor(private formBuilder: FormBuilder, private elementRef: ElementRef,
    private router: Router,
    private authService: AuthService,
    private toast: ToastrService,

    private sessionStorageService: SessionStorageService
  ) {
  }
  ngOnInit(): void {
    this.formGroup = this.formBuilder.group({
      mobile: ['', Validators.required],
    });
  }
  ngAfterViewInit() {
    this.elementRef.nativeElement.querySelector('#mobile').focus();
  }
  get f() { return this.formGroup.controls; }
  public submit(): void {
    if (this.formGroup.invalid) {
      this.formGroup.markAllAsTouched();
      return;
    }
    this.isSubmit = true;
    this.authService.registerAccount(
      this.formGroup.value
    ).subscribe(resp => {
      if (resp.error) {
        this.toast.error(resp.error.message);
        return;
      }
      this.go();
      this.isSubmit = false;
    }, error => {
      this.isSubmit = false;
      this.toast.error();
    });
  }
  go() {
    this.sessionStorageService.store(WEB_STORAGE.MOBILE, this.f['mobile'].value);
    this.router.navigate(['/signin/active-code']);

  }
}
