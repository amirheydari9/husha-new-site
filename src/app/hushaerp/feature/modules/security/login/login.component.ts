import { AfterViewInit, Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { SessionStorageService } from 'ngx-webstorage';
import {DirectionService} from '../../../services/direction.service';
import {UserService} from '../../../../../core/user/user.service';
import {AuthService} from '../../../../../core/auth/auth.service';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    standalone: false
})
export class LoginComponent implements OnInit, AfterViewInit {
  @Input() rightDir: boolean = false;
  formGroup!: FormGroup;
  isSubmit = false;
  constructor(private formBuilder: FormBuilder, private elementRef: ElementRef, private directionService: DirectionService,
    private userService: UserService,
    private authService: AuthService,
    private toast: ToastrService,
    private sessionStorageService: SessionStorageService,
  ) {
  }
  ngOnInit(): void {
    this.formGroup = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      remember: ['']
    });
  }
  ngAfterViewInit() {
    this.elementRef.nativeElement.querySelector('#username').focus();
  }
  get f() { return this.formGroup.controls; }
  public submit(): void {
    if (this.formGroup.invalid) {
      this.formGroup.markAllAsTouched();
      return;
    }
    this.isSubmit = true;
    this.authService.login(
      this.formGroup.value
    ).subscribe(resp => {
      this.isSubmit = false;
      if (resp.error) {
        this.toast.error(resp.error.message);
        return;
      }
      this.go();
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
      // const user: User= resp.response;
      // this.userService.storeUserData(user);
    }, error => {
      this.toast.error();
    });
  }
  keytab(event: any) {
    const element = event.srcElement;
    if (element == null) {
      return;
    } else {
      this.elementRef.nativeElement.querySelector('#password').focus();
    }
  }
}
