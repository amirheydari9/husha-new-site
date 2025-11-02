import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { combineLatest, Subscription } from 'rxjs';
import { distinctUntilChanged, filter } from 'rxjs/operators';
import { Shop } from '../../../models/shop.';
import { Router } from '@angular/router';
// import { LanguageService } from 'src/app/hushaerp/feature/services/language.service';
import { Service } from '../../../models/service';
import {MetaTagService} from '../../../../../shared/service/meta-tag.service';
import {LanguageService} from '../../../services/language.service';
import {Seo} from '../../../../../shared/model/seo.model';
import {SEO} from '../../../../../public/seo';
// import { MetaTagService } from 'src/app/shared/service/meta-tag.service';
// import { Seo } from 'src/app/shared/model/seo.model';
// import { SEO } from 'src/app/public/seo';

@Component({
    selector: 'jhi-cloud-service-details',
    templateUrl: './cloud-service-details.component.html',
    styleUrls: ['./cloud-service-details.component.scss'],
    standalone: false
})
export class CloudServiceDetailsComponent implements OnInit, OnDestroy {
  @Input() dataInput: Service;
  @Output() submitButton: EventEmitter<any>;
  @Output() backbutton: EventEmitter<any>;
  @Input() rightDirection: boolean;
  subs1: Subscription;
  subs2: Subscription;
  subs3: Subscription;
  month: [];
  shopForm: FormGroup;
  today;
  emitData: Shop = new Shop();
  total;
  totalWithTax: number;
  selectedLanguage;
  price = 16000;
  dateObject = '';
  datePickerConfig;
  selectedDate;
  constructor(
    private formBuilder: FormBuilder,
    private translateService: TranslateService,
    private router: Router,
    private metaTagService: MetaTagService,
    private languageService: LanguageService) {
    this.dataInput = new Service();

    this.submitButton = new EventEmitter<any>();
    this.backbutton = new EventEmitter<any>();
  }

  ngOnInit(): void {
    this.seo(this.dataInput);
    this.subs1 = this.languageService.currentLanguage.subscribe(data => this.selectedLanguage = data);
    this.getMonthCaption();
    this.subs2 = this.translateService.onLangChange.subscribe(data => {
      this.selectedLanguage = data.lang;
      this.datePickerConfig = {
        drops: 'up',
        format: 'DD-MM-YYYY',
        locale: this.selectedLanguage
      };
      this.getMonthCaption();
    });

    this.form();
    this.shopForm.get('total').disable();
    combineLatest(
      [this.shopForm.get('month').valueChanges.pipe(filter(data => !isNaN(data))).pipe(distinctUntilChanged()),]
    )
      .subscribe(
        data => {
          this.total = this.price * this.getMounth().value;
          this.totalWithTax = this.total + ((this.total * 9) / 100);
          this.shopForm.get('total').setValue(this.totalWithTax);
        });
    this.appendData();

  }

  getMonthCaption() {
    this.subs3 = this.translateService.get('modules.productCaption.month').subscribe(data => {
      this.month = data;
    });
  }
  getTodayDate() {
    this.today = new Date().toISOString().split('T')[0];
  }
  form() {
    this.shopForm = this.formBuilder.group({
      month: ['', Validators.required],
      // date: [this.today, Validators.required],
      params: [''],
      total: [this.price],
    });
  }

  get f() { return this.shopForm.controls; }

  getMounth() {
    return this.shopForm.get('month');
  }
  getDate() {
    return this.shopForm.get('date');
  }
  appendData() {
    this.emitData.id = this.dataInput.id;
    this.emitData.title = this.dataInput.title;
    // this.emitData.img = this.dataInput.img;
  }
  submitEmitter() {

    if (this.shopForm.valid) {
      this.emitData.month = this.getMounth().value;
      this.emitData.date = this.selectedDate;
      this.emitData.totalPrice = this.shopForm.get('total').value;
      this.submitButton.emit(this.emitData);
    } else {
      return;
    }
  }

  goBack() {
    this.backbutton.emit();
  }

  ngOnDestroy() {
    this.subs1?.unsubscribe();
    this.subs2?.unsubscribe();
    this.subs3?.unsubscribe();
  }
  private seo(service: Service): void {
    const seo: Seo = SEO.services;
    this.metaTagService.setTitle(service.title || seo.title);
    this.metaTagService.setDescription(seo.description);
    this.metaTagService.setCanonicalURL(seo.canonical + '/' + service.id);
  }
}
