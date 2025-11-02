import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CooperationService } from '../../../services/cooperation.service';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { DirectionService } from '../../../services/direction.service';
import { Cooperation } from '../../../models/cooperation';
import { SweetAlert2Service } from '../../../services/sweet-alert2.service';
import { TranslateService } from '@ngx-translate/core';
import { Base } from '../../../models/base';
import { ToastrService } from 'ngx-toastr';
import { SessionStorageService } from 'ngx-webstorage';
import {WEB_STORAGE} from '../../../../../public/web-storage';

@Component({
    selector: 'app-cooperation-details',
    templateUrl: './cooperation-details.component.html',
    styleUrls: ['./cooperation-details.component.scss'],
    standalone: false
})
export class CooperationDetailsComponent implements OnInit, OnDestroy {
  cooperationForm: FormGroup;
  subs1: Subscription;
  subs2: Subscription;
  subs3: Subscription;
  rightDirection: boolean;
  emitData: Cooperation;
  sweetAlertData: Base;
  messages: any;
  id: any;
  pageName: string;
  username: string;
  ls = WEB_STORAGE;
  constructor(private formBuilder: FormBuilder,
    private directionService: DirectionService,
    private cooperationService: CooperationService,
    private sweetAlert: SweetAlert2Service,
    private toaseter: ToastrService,
    private translate: TranslateService,
    private sessionStorageService: SessionStorageService,
    private route: ActivatedRoute) {
    this.subs1 = this.route.paramMap.subscribe((data: any) => {
      this.id = data.params.id;
      this.emitData = new Cooperation();
    });
  }


  ngOnInit(): void {
    this.getDirection();
    this.getMessages();
    this.createForm();
    this.subs1 = this.translate.onLangChange.subscribe(() => {
      this.getMessages();
    });
    const pageObject = [
      { id: 1, title: 'فروشنده شو' },
      { id: 2, title: 'حسابدار شو' },
      { id: 3, title: 'پشتیبان شو' },
      { id: 4, title: 'حسابرس شو' },
    ];
    this.pageName = pageObject.find(val => +val.id === +this.id).title;
    // this.username = localStorage.getItem('accountName');
    this.username = this.sessionStorageService.retrieve(this.ls.ACCESS_TOKEN);
  }

  getMessages() {
    this.subs3 = this.translate.get('modules.sweetAlert.cooperation').subscribe(data => this.sweetAlertData = data);
    this.subs3 = this.translate.get('modules.messages').subscribe(value => {
      this.messages = value;
    });
  }

  createForm() {

    this.cooperationForm = this.formBuilder.group({
      description: ['', Validators.required],
      accept: ['', Validators.required]
    });

  }
  getDirection() {
    this.subs2 = this.directionService.currentDirection.subscribe(dir => {
      this.rightDirection = dir !== 'ltr';
    });
  }

  onSubmit() {
    this.emitData.cooperationTypeId = Number(this.id);
    this.emitData.description = this.cooperationForm.get('description').value;
    this.emitData.status = 0;
    console.log(this.emitData);
    this.cooperationService.create(this.emitData).subscribe(() => {
      this.sweetAlert.customAlert({
        title: this.sweetAlertData.title,
        text: this.sweetAlertData.text,
        icon: 'success',
        showCancelButton: false,
        confirmButtonText: this.sweetAlertData.confirmButton,
      });
    }, error => {
      if (error.status === 401) {
        this.toaseter.error(this.messages.userWrong);
      } else if (error.status === 504) {
        this.toaseter.error(this.messages.serverNotConnect);
      } else {
        this.toaseter.error(this.messages.resetError);
      }
    });
    // console.log(this.cooperationForm.value);
  }

  ngOnDestroy() {
    this.subs1?.unsubscribe();
    this.subs2?.unsubscribe();
    this.subs3?.unsubscribe();
  }

}
