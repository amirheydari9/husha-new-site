import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Subscription, forkJoin } from 'rxjs';
import {ServiceType} from '../../../../feature/models/serviceType';
import {ReqWebinar} from '../../../../feature/models/req-webinar.model';
import {TheDocument} from '../../../../feature/models/document.model';
import {DATA} from '../../../../../public/data';
import {ResWebinar} from '../../../../feature/models/res-webinar.model';
// import {SolarDatePickerConfig} from '../../../../../public/solar-datepicker-config';
import {WebinarService} from '../../../../feature/services/webinar.service';
import {ServiceService} from '../../../../feature/services/service.service';
import {IResponse} from '../../../../feature/models/response.model';
import {milisecondToJalali} from '../../../../../public/date-time';
// import { TheDocument } from 'src/app/hushaerp/feature/models/document.model';
// import { ReqWebinar } from 'src/app/hushaerp/feature/models/req-webinar.model';
// import { ResWebinar } from 'src/app/hushaerp/feature/models/res-webinar.model';
// import { IResponse } from 'src/app/hushaerp/feature/models/response.model';
// import { ServiceType } from 'src/app/hushaerp/feature/models/serviceType';
// import { ServiceService } from 'src/app/hushaerp/feature/services/service.service';
// import { WebinarService } from 'src/app/hushaerp/feature/services/webinar.service';
// import { DATA } from 'src/app/public/data';
// import { miladiToJalali, milisecondToJalali } from 'src/app/public/date-time';
// import { SolarDatePickerConfig } from 'src/app/public/solar-datepicker-config';

@Component({
    selector: 'app-webinar-form',
    templateUrl: './webinar-form.component.html',
    styleUrls: ['./webinar-form.component.scss'],
    standalone: false
})
export class WebinarFormComponent implements OnInit {
  formGroup: FormGroup;
  serviceData!: ServiceType[];
  formData: ReqWebinar;
  ckeConfig = {
    removePlugins: 'undo',
    contentsLangDirection: 'rtl'
  };
  imageData: TheDocument = new TheDocument();
  public imageSrc = '';
  // documentsData: Document[] = [{ id: 1, name: 'img1.png' },{ id: 2, name: 'img2.png' },{ id: 3, name: 'img3.png' }];
  documentsData: TheDocument[] = [];
  statusData = DATA.webinarStatus;
  subs1: Subscription;
  data: ResWebinar;
  id: number;
  // title	string
  // teacher	string
  // description	string
  // image	ReqDocumentsModel{...}
  // link	string
  // mediaLink	string
  // serviceId	integer($int32)
  // startDate	integer($int64)
  // endDate	integer($int64)
  // status	integer($int32)
  get title() {
    return this.formGroup.get('title');
  }
  get teacher() {
    return this.formGroup.get('teacher');
  }
  get description() {
    return this.formGroup.get('description');
  }
  get image() {
    return this.formGroup.get('image');
  }
  get link() {
    return this.formGroup.get('link');
  }
  get mediaLink() {
    return this.formGroup.get('mediaLink');
  }
  get serviceId() {
    return this.formGroup.get('serviceId');
  }
  get startDate() {
    return this.formGroup.get('startDate');
  }
  get endDate() {
    return this.formGroup.get('endDate');
  }
  get status() {
    return this.formGroup.get('status');
  }
  startDate_: string;
  endDate_: string;
  // solardateConfig = SolarDatePickerConfig();
  constructor(private formBuilder: FormBuilder,
    private webinarService: WebinarService,
    private bizServicesService: ServiceService,
    private activatedRoute: ActivatedRoute,
    private toastrService: ToastrService,
    private datePipe: DatePipe,
    private router: Router) {
    this.formGroup = this.formBuilder.group({
      title: ['', [Validators.required, Validators.maxLength(250)]],
      teacher: ['', [Validators.required, Validators.maxLength(250)]],
      description: ['', [Validators.required, Validators.maxLength(200)]],
      status: ['', [Validators.required]],
      image: [null],
      link: [''],
      mediaLink: [''],
      serviceId: ['', [Validators.required]],
      startDate: ['', [Validators.required]],
      endDate: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.id = this.activatedRoute.snapshot.params['id'];
    if (this.id) {
      this.getGuidelinesById();
    }
    this.getBizServiceData();
  }
  getGuidelinesById() {
    this.webinarService.getById(this.id).subscribe((resp: IResponse) => {
      if (resp.error) {
        return;
      }
      this.data = resp.response;
      this.formGroup.patchValue(this.data);
      this.startDate_ = milisecondToJalali(this.data.startDate);
      this.endDate_ = milisecondToJalali(this.data.endDate);
      this.serviceId.setValue(this.data.service?.id);
      this.image.setValue(null);
    })
  }
  goBack() {
    this.router.navigate(['/panel/webinar']);
  }

  ngOnDestroy() {
    this.subs1?.unsubscribe();
  }
  getBizServiceData() {
    this.subs1 = this.bizServicesService.get(0, 100).subscribe(data => {
      this.serviceData = data.response;
    });
  }
  submit(): void {
    this.formData = this.formGroup.value;
    if (this.imageData.data) {
      this.formData.image = this.imageData;
    }
    if (this.id) {
      this.formData.id = +this.id;
      this.edit();
    } else {
      this.add();
    }
  }
  private add(): void {
    this.webinarService.add(this.formData).subscribe((resp: IResponse) => {
      if (resp.error) {
        this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد')
        return;
      }
      this.toastrService.success('اطلاعات اضافه شد', 'تایید');
      this.goBack();
    },
      () => this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد'));
  }
  private edit(): void {
    this.webinarService.update(this.formData).subscribe((resp: IResponse) => {
      if (resp.error) {
        this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد')
        return;
      }
      this.toastrService.success('اطلاعات ثبت  شد', 'تایید');
      this.goBack();
    },
      () => this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد'));
  }
  private checkDocForAdd(): boolean {
    return !!this.documentsData.filter(val => !val.id).length;
  }
  handleInputChange(e: any) {
    const file = e.dataTransfer ? e.dataTransfer.files[0] : e.target.files[0];
    const pattern = /image-*/;
    const reader = new FileReader();
    if (!file.type.match(pattern)) {
      alert('invalid format');
      return;
    }
    reader.onload = this._handleReaderLoaded.bind(this);
    reader.readAsDataURL(file);
  }
  _handleReaderLoaded(e: any) {
    const reader = e.target;
    this.imageData.name = 'img.png';
    this.imageData.data = reader.result;
    this.imageData.priority = 1;
  }
  onDateChanged(event, fieldName: string) {
    if (!event) {
      return;
    }
    const miladiDate = this.datePipe.transform(event._d, 'YYYY-MM-dd'); // miladi
    const date = new Date(miladiDate);
    this.formGroup.get(fieldName).setValue(date.getTime());
  }
}
