import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { SessionStorageService } from 'ngx-webstorage';
import { Subscription } from 'rxjs';
import {UserService} from '../../../../../core/user/user.service';
import {AuthService} from '../../../../../core/auth/auth.service';
import {DirectionService} from '../../../services/direction.service';
import {WEB_STORAGE} from '../../../../../public/web-storage';
import {User} from '../../../../../core/user/user.model';

@Component({
    selector: 'app-active-code',
    templateUrl: './active-code.component.html',
    styleUrls: ['./active-code.component.scss'],
    standalone: false
})
export class ActiveCodeComponent implements OnInit {
  rightDir: boolean;
  formGroup: FormGroup;
  isSubmit = false;
  subs: Subscription;
  constructor(private formBuilder: FormBuilder, private elementRef: ElementRef, private directionService: DirectionService,
    private userService: UserService,
    private authService: AuthService,
    private toast: ToastrService,
    private sessionStorageService: SessionStorageService,

  ) {
    this.subs = this.directionService.currentDirection.subscribe(dir => {
      this.rightDir = dir !== 'ltr';
    });
  }
  ngOnInit(): void {
    this.formGroup = this.formBuilder.group({
      code: ['', Validators.required],
    });
  }
  ngAfterViewInit() {
    this.elementRef.nativeElement.querySelector('#code').focus();
  }
  get f() { return this.formGroup.controls; }
  public submit(): void {
    if (this.formGroup.invalid) {
      this.formGroup.markAllAsTouched();
      return;
    }
    const mobile = this.sessionStorageService.retrieve(WEB_STORAGE.MOBILE);
    const userData = new User();
    userData.username = mobile;
    userData.password = this.f['code'].value;
    this.isSubmit = true;
    this.authService.login(
      userData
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
    this.userService.getMy().subscribe((resp) => {
      if (resp.error) {
        this.toast.error(resp.error.message);
        return;
      }
      // const user: User = resp.response;
      // this.userService.storeUserData(user);
    }, error => {
      this.toast.error();

    });
  }
  ngOnDestroy() {
    this.subs?.unsubscribe();
  }
}
