import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { User } from 'src/app/core/user/user.model';
import { Blog } from '../../../../feature/models/blog';
import { ServiceService } from '../../../../feature/services/service.service';
import { ServiceType } from '../../../../feature/models/serviceType';
import { Subscription } from 'rxjs';
// import { Images } from 'src/app/hushaerp/feature/models/imges';
// import { KeywordsService } from 'src/app/hushaerp/feature/services/keywords.service';
// import { Keyword } from 'src/app/hushaerp/feature/models/keyword';
import { ToastrService } from 'ngx-toastr';
import { BlogService } from "../../../../feature/services/blog.service";
import {Keyword} from '../../../../feature/models/keyword';
import {DATA} from '../../../../../public/data';
import {User} from '../../../../../core/user/user.model';
import {KeywordsService} from '../../../../feature/services/keywords.service';
import {Images} from '../../../../feature/models/imges';
// import { DATA } from 'src/app/public/data';



@Component({
    selector: 'jhi-form-blog',
    templateUrl: './form-blog.component.html',
    styles: [],
    standalone: false
})
export class FormBlogComponent implements OnInit, OnDestroy {

  GroupForm!: FormGroup;
  @Output() submitButton: EventEmitter<any>;
  @Output() backButton: EventEmitter<any>;
  @Input() dataBlogInput: Blog;
  serviceData!: ServiceType[];
  keywordData!: Keyword[];
  selectedOption: any = [];
  statusData = DATA.status;
  addNewKeyword: Keyword;
  username!: User;
  emitData: Blog = new Blog();
  ckeConfig: any;
  public imageSrc = '';
  subs1!: Subscription;
  subs2!: Subscription;
  constructor(private fb: FormBuilder, private bizServicesService: ServiceService,
    private blogService: BlogService,
    private toastrService: ToastrService,
    private keywordsService: KeywordsService) {
    this.submitButton = new EventEmitter<any>();
    this.backButton = new EventEmitter<any>();
    this.dataBlogInput = new Blog();
    this.emitData.image = new Images();
    this.addNewKeyword = new Keyword();

  }

  ngOnInit(): void {
    this.ckeConfig = {
      removePlugins: 'undo',
      contentsLangDirection: 'rtl'
    };

    this.GroupForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(250)]],
      summary: ['', [Validators.required, Validators.maxLength(200)]],
      comment: ['', [Validators.required]],
      keyWords: [[], [Validators.required]],
      status: ['', [Validators.required]],
      img: [''],
      serviceId: [''],
      headTitle: ['', Validators.maxLength(70)],
      headDescription: ['', Validators.maxLength(150)],
    });
    this.getBizServiceData();
    this.getkeyWordsData();
    if (this.dataBlogInput && this.dataBlogInput.keywords) {
      console.log(this.dataBlogInput)
      for (const item of this.dataBlogInput.keywords) {
        this.selectedOption.push(item.id);
      }
      this.getTitle()!.setValue(this.dataBlogInput.title);
      this.getSummary()!.setValue(this.dataBlogInput.summary);
      this.getComment()!.setValue(this.dataBlogInput.description);
      this.getStatus()!.setValue(this.dataBlogInput.status);
      this.getKeyWords()!.setValue(this.selectedOption);
      this.getBizServices()!.setValue(this.dataBlogInput.service.id);
      this.getHeadTitle()!.setValue(this.dataBlogInput.headTitle);
      this.getHeadDescription()!.setValue(this.dataBlogInput.headDescription);

      this.toDataURL(this.dataBlogInput.image, (data: string) => {
        this.imageSrc = data;
      }
      );
    }
    // }

  }


  getImage() {

  }

  addCustomKeywords(name:string) {
    return new Promise((resolve) => {
      this.addNewKeyword.title = name;
      this.keywordsService.create(this.addNewKeyword).subscribe(data => {
        console.log(data);
        setTimeout(value => {
          resolve({ id: data.response.id, title: data.response.title, valid: true });
        }, 1000);
      }, () => this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد'));
    });
  }
  getTitle() {
    return this.GroupForm.get('title');
  }
  getSummary() {
    return this.GroupForm.get('summary');
  }
  getComment() {
    return this.GroupForm.get('comment');
  }
  getKeyWords() {
    return this.GroupForm.get('keyWords');
  }
  getStatus() {
    return this.GroupForm.get('status');
  }
  getImgUrl() {
    return this.GroupForm.get('img');
  }

  getImgName() {
    return this.GroupForm.get('imgName');
  }

  getBizServices() {
    return this.GroupForm.get('serviceId');
  }
  getHeadTitle() {
    return this.GroupForm.get('headTitle');
  }
  getHeadDescription() {
    return this.GroupForm.get('headDescription');
  }

  getBizServiceData() {
    this.subs1 = this.bizServicesService.get(0, 100).subscribe(data => {
      this.serviceData = data.response;
    });
  }

  getkeyWordsData() {
    this.subs2 = this.keywordsService.get(0, 100).subscribe(data => {
      this.keywordData = data.response;
    });
  }


  appendData() {

    this.emitData.id = this.dataBlogInput.id;
    this.emitData.title = this.getTitle()!.value;
    this.emitData.summary = this.getSummary()!.value;
    this.emitData.description = this.getComment()!.value;
    this.emitData.keywords = this.getKeyWords()!.value;
    this.emitData.status = this.getStatus()!.value;
    this.emitData.image.name = this.getImgUrl()!.value.replace('C:\\fakepath\\', '') || 'img.png';
    this.emitData.image.data = this.imageSrc;
    this.emitData.serviceId = Number(this.getBizServices()!.value || this.dataBlogInput.serviceId);
    this.emitData.headTitle = this.getHeadTitle()!.value;
    this.emitData.headDescription = this.getHeadDescription()!.value;
  }

  submit() {
    this.appendData();
    console.log(this.emitData)
    this.submitButton.emit(this.emitData);
  }

  back() {
    this.backButton.emit();
  }

  handleInputChange(e:any) {
    console.log(e);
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

  _handleReaderLoaded(e:any) {
    const reader = e.target;
    this.imageSrc = reader.result;
  }

  toDataURL(url: any, callback:any) {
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
    this.subs2?.unsubscribe();
  }
}
