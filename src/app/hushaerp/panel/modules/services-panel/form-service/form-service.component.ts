import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Service } from '../../../../feature/models/service';
import { CategoryServiceService } from '../../../../feature/services/category-service.service';
import { Category } from '../../../../feature/models/category';
import { Subscription } from 'rxjs';
import { Type } from 'src/app/hushaerp/feature/models/type';
import { DATA } from 'src/app/public/data';
import { ToastrService } from 'ngx-toastr';
@Component({
    selector: 'jhi-form-service',
    templateUrl: './form-service.component.html',
    styles: [],
    standalone: false
})
export class FormServiceComponent implements OnInit, OnDestroy {
  ckeConfig: any;
  GroupForm: FormGroup;
  @Output() submitButton: EventEmitter<any>;
  @Output() backButton: EventEmitter<any>;
  statusData = DATA.serviceStatus;
  // @Input() dataServiceInput: ServiceType;
  @Input() dataServiceInput: Service;
  emitData: Service = new Service();
  allCategories: Category[] = [];
  allServicesTypes: Type[] = [];
  selectedIds: any[] = [];
  public imageSrc = '';
  subs1!: Subscription;
  subs2!: Subscription;
  addCustomService = (term: any) => ({ id: term, name: term });

  constructor(private toastrService: ToastrService, private fb: FormBuilder, private categoryService: CategoryServiceService, private changeDetectorRef: ChangeDetectorRef) {
    this.submitButton = new EventEmitter<any>();
    this.backButton = new EventEmitter<any>();
  }
  ngOnInit(): void {
    this.getAllCategories();
    this.getAllServiceTypes();
    this.ckeConfig = {
      removePlugins: 'undo',
      contentsLangDirection: 'rtl'
    };
    this.GroupForm = this.fb.group({
      title: ['', [Validators.required]],
      comment: ['', [Validators.required]],
      img: [''],
      status: ['', [Validators.required]],
      menuOrder: ['', [Validators.required]],
      categories: [[]],
      serviceType: ['', [Validators.required]],
      siteShow: [false]
    });
  }
  getAllCategories() {
    this.subs1 = this.categoryService.getAllCategories().subscribe(data => {
      this.allCategories = data.response;
    });
  }
  getAllServiceTypes() {
    this.subs2 = this.categoryService.getServiceType().subscribe(data => {
      console.log(data);
      this.allServicesTypes = data.response;
    });
  }
  getTitle() {
    return this.GroupForm.get('title');
  }
  getComment() {
    return this.GroupForm.get('comment');
  }
  getLogo() {
    return this.GroupForm.get('img');
  }
  // getSiteShow() {
  //   return this.GroupForm.get('keyWords');
  // }
  getStatus() {
    return this.GroupForm.get('status');
  }
  getMenuOrder() {
    return this.GroupForm.get('menuOrder');
  }
  getSiteShow() {
    return this.GroupForm.get('siteShow');
  }
  getServiceCategories() {
    return this.GroupForm.get('categories');
  }
  getServiceType() {
    return this.GroupForm.get('serviceType');
  }
  appendData() {
    this.emitData.id = this.dataServiceInput?.id || null;
    this.emitData.title = this.getTitle().value;
    this.emitData.description = this.getComment().value;
    // this.emitData.logo = this.getLogo().value;
    this.emitData.logo.name = this.getLogo()!.value.replace('C:\\fakepath\\', '') || 'husha.png';
    this.emitData.logo.data = this.imageSrc;
    this.emitData.siteShow = true;
    this.emitData.isActive = true;
    this.emitData.status = this.getStatus().value;
    this.emitData.menuOrder = this.getMenuOrder().value;
    this.emitData.siteShow = this.getSiteShow().value;
    // const category: Category[] = this.getServiceCategories().value
    // this.emitData.categories = category.map(({ id }) => id);
    this.emitData.categories = this.getServiceCategories().value;
    this.emitData.serviceTypeId = this.getServiceType().value;
  }
  submit() {
    console.log('submit');

    this.appendData();
    console.log(this.emitData);
    this.submitButton.emit(this.emitData);
  }
  back() {
    this.backButton.emit();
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
    this.imageSrc = reader.result;
  }
  toDataURL(url: string, callback: any) {
    var xhr = new XMLHttpRequest();
    xhr.onload = () => {
      var reader = new FileReader();
      reader.onloadend = () => {
        callback(reader.result);
      };
      reader.readAsDataURL(xhr.response);
    };
    xhr.open('GET', url);
    xhr.responseType = 'blob';
    xhr.send();
  }
  ngOnDestroy() {
    this.subs1?.unsubscribe();
    this.subs2.unsubscribe();
  }
  ngAfterViewInit(): void {
    if (this.dataServiceInput) {
      console.log('this.dataServiceInput 44=', this.dataServiceInput);
      const category: Category[] = this.dataServiceInput.categories as Category[];
      // this.emitData.categories = category.map(({ id }) => id);

      this.selectedIds = category.map(({ id }) => id);
      console.log(this.selectedIds);
      this.getTitle()!.setValue(this.dataServiceInput.title);
      this.getComment()!.setValue(this.dataServiceInput.description);
      this.getStatus()!.setValue(this.dataServiceInput.status);
      this.getSiteShow()!.setValue(this.dataServiceInput.siteShow);
      this.getMenuOrder()!.setValue(this.dataServiceInput.menuOrder);
      this.getServiceCategories()!.setValue(this.selectedIds);
      this.getServiceType()!.setValue(this.dataServiceInput.serviceType.id);
      // this.imageSrc = this.dataServiceInput.logo;
      // this.toDataURL(this.dataServiceInput.logo, (data: any) => {
      //   console.log(data);
      //   this.imageSrc = data;
      // }
      // );
    }
    this.changeDetectorRef.detectChanges();
  }
  addCustomKeywords(name: string) {
    return new Promise((resolve) => {
      this.categoryService.create({ title: name, isActive: true }).subscribe(data => {
        console.log(data);
        setTimeout(value => {
          resolve({ id: data.response.id, title: data.response.title, valid: true });
        }, 1000);
      }, () => this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد'));
    });
  }
}
