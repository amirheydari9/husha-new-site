import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { forkJoin, Subscription } from 'rxjs';
// import { ServiceType } from 'src/app/hushaerp/feature/models/serviceType';
// import { ServiceService } from 'src/app/hushaerp/feature/services/service.service';
import { GuidelinesService } from '../../../../feature/services/guidelines.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { IResponse } from '../../../../feature/models/response.model';
import {ReqGuidelines} from '../../../../feature/models/req-guidelines.model';
import {TheDocument} from '../../../../feature/models/document.model';
import {DATA} from '../../../../../public/data';
import {ResGuideline} from '../../../../feature/models/res-guideline.model';
import {ServiceType} from '../../../../feature/models/serviceType';
import {ServiceService} from '../../../../feature/services/service.service';
// import { ResGuideline } from 'src/app/hushaerp/feature/models/res-guideline.model';
// import { TheDocument } from 'src/app/hushaerp/feature/models/document.model';
// import { ReqGuidelines } from 'src/app/hushaerp/feature/models/req-guidelines.model';
// import { DATA } from 'src/app/public/data';

@Component({
    selector: 'app-guideline-form',
    templateUrl: './guideline-form.component.html',
    styleUrls: ['./guideline-form.component.scss'],
    standalone: false
})
export class GuidelineFormComponent implements OnInit {
  formGroup: FormGroup;
  serviceData!: ServiceType[];
  formData: ReqGuidelines;
  ckeConfig = {
    removePlugins: 'undo',
    contentsLangDirection: 'rtl'
  };
  imageData: TheDocument = new TheDocument();
  public imageSrc = '';
  // documentsData: Document[] = [{ id: 1, name: 'img1.png' },{ id: 2, name: 'img2.png' },{ id: 3, name: 'img3.png' }];
  documentsData: TheDocument[] = [];
  statusData = DATA.status;
  subs1: Subscription;
  data: ResGuideline;
  id: number;
  get description() {
    return this.formGroup.get('description');
  }
  get documents() {
    return this.formGroup.get('documents');
  }
  get image() {
    return this.formGroup.get('image');
  }
  get serviceId() {
    return this.formGroup.get('serviceId');
  }
  get status() {
    return this.formGroup.get('status');
  }
  get title() {
    return this.formGroup.get('title');
  }
  get headTitle() {
    return this.formGroup.get('headTitle');
  }
  get headDescription() {
    return this.formGroup.get('headDescription');
  }
  constructor(private formBuilder: FormBuilder, private servicesService: GuidelinesService,
    private guidelinesService: GuidelinesService,
    private bizServicesService: ServiceService,
    private activatedRoute: ActivatedRoute,
    private toastrService: ToastrService,
    private router: Router) {
    this.formGroup = this.formBuilder.group({
      title: ['', [Validators.required, Validators.maxLength(250)]],
      description: ['', [Validators.required, Validators.maxLength(200)]],
      status: ['', [Validators.required]],
      image: [null],
      documents: [null],
      serviceId: ['', [Validators.required]],
      headTitle: ['', [Validators.maxLength(70), Validators.required]],
      headDescription: ['', [Validators.maxLength(150), Validators.required]],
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
    this.guidelinesService.getGuidelinesById(this.id).subscribe((resp: IResponse) => {
      if (resp.error) {
        return;
      }
      this.data = resp.response;
      this.title.setValue(this.data.title);
      this.description.setValue(this.data.description);
      this.status.setValue(this.data.status);
      this.serviceId.setValue(this.data.service.id);
      this.headTitle.setValue(this.data.headTitle);
      this.headDescription.setValue(this.data.headDescription);
      if (this.data.documents?.length) {
        this.documentsData = this.data.documents;
      }
    })
  }
  goBack() {
    this.router.navigate(['/panel/guideline']);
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
    this.guidelinesService.addGuideline(this.formData).subscribe((resp: IResponse) => {
      if (resp.error) {
        this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد')
        return;
      }
      this.toastrService.success('اطلاعات اضافه شد', 'تایید');
      if (this.checkDocForAdd()) {
        this.addDoc(resp.response.id);
      } else {
        this.goBack();
      }
    },
      () => this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد'));
  }
  private edit(): void {
    this.guidelinesService.updateGuideline(this.formData).subscribe((resp: IResponse) => {
      if (resp.error) {
        this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد')
        return;
      }
      this.toastrService.success('اطلاعات ثبت  شد', 'تایید');
      if (this.checkDocForAdd()) {
        this.addDoc(resp.response.id);
      } else {
        this.goBack();
      }
    },
      () => this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد'));
  }
  private checkDocForAdd(): boolean {
    return !!this.documentsData.filter(val => !val.id).length;
  }
  private addDoc(guidelineId: number): void {
    const apiData = [];
    const fileFilter = this.documentsData.filter(val => !val.id);
    fileFilter.forEach(doc => {
      apiData.push(
        this.guidelinesService.addDocumentToGuideline(guidelineId, doc)
      )
    });
    forkJoin(apiData).subscribe(resp => {
      Array.from(resp).forEach((eachResp: IResponse, responsecount: number) => {
        if (eachResp.error) {
          const msg = `File number ${responsecount} has problem.`
          this.toastrService.error(msg, 'error');
        }
      });
      this.goBack();
    }, error => {
      this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد');
    })
    // this.router.navigate(['/panel/guideline']);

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
    this.imageData.name = this.image.value.replace('C:\\fakepath\\', '') || 'img.png';
    this.imageData.data = reader.result;
    this.imageData.priority = 1;
  }
}
