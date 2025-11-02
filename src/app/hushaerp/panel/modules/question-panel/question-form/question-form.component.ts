import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { Questions } from 'src/app/hushaerp/feature/models/questions';
import { ReqQuestion } from 'src/app/hushaerp/feature/models/req-question.model';
import { IResponse } from 'src/app/hushaerp/feature/models/response.model';
import { ServiceType } from 'src/app/hushaerp/feature/models/serviceType';
import { ServiceService } from 'src/app/hushaerp/feature/services/service.service';
import { DATA } from 'src/app/public/data';
import { QuestionsService } from '../../../../feature/services/questions.service';

@Component({
    selector: 'app-question-form',
    templateUrl: './question-form.component.html',
    styleUrls: ['./question-form.component.scss'],
    standalone: false
})
export class QuestionFormComponent implements OnInit {
  formGroup: FormGroup;
  serviceData!: ServiceType[];
  ckeConfig = {
    removePlugins: 'undo',
    contentsLangDirection: 'rtl'
  };
  statusData = DATA.status;
  subs1: Subscription;
  data: Questions;
  id: number;
  get question() {
    return this.formGroup.get('question');
  }
  get answer() {
    return this.formGroup.get('answer');
  }
  get serviceId() {
    return this.formGroup.get('serviceId');
  }
  constructor(private formBuilder: FormBuilder,
    private questionsService: QuestionsService,
    private bizServicesService: ServiceService,
    private activatedRoute: ActivatedRoute,
    private toastrService: ToastrService,
    private router: Router) {
    this.formGroup = this.formBuilder.group({
      question: ['', [Validators.required, Validators.maxLength(250)]],
      answer: ['', Validators.required],
      serviceId: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.id = this.activatedRoute.snapshot.params.id;
    console.log('this.id==',this.id);

    if (this.id) {
      this.getQuestion();
    }
    this.getBizServiceData();
  }
  getQuestion() {
    this.questionsService.getQuestion(this.id).subscribe((resp: IResponse) => {
      if (resp.error) {
        return;
      }
      this.data = resp.response;
      this.serviceId.setValue(this.data.service.id);
      this.answer.setValue(this.data.answer);
      this.question.setValue(this.data.question);
    })
  }
  goBack() {
    this.router.navigate(['/panel/question']);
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
    if (this.id) {
      this.edit();
    } else {
      this.add();
    }
  }
  private add(): void {
    const question: ReqQuestion = this.formGroup.value;
    this.questionsService.addQuestion(question).subscribe((resp: IResponse) => {
      if (resp.error) {
        this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد')
        return;
      }
      this.toastrService.success('اطلاعات اضافه شد', 'تایید');
      this.router.navigate(['/panel/question']);
    },
      () => this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد'));
  }
  private edit(): void {
    const question: ReqQuestion = this.formGroup.value;
    question.id = this.id;
    this.questionsService.updateQuestion(question).subscribe((resp: IResponse) => {
      if (resp.error) {
        this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد')
        return;
      }
      this.toastrService.success('اطلاعات ثبت  شد', 'تایید');
      this.router.navigate(['/panel/question']);
    },
      () => this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد'));
  }
}
