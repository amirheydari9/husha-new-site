import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ServiceService } from '../../../../feature/services/service.service';
import { Service } from '../../../../feature/models/service';
import { Subscription } from 'rxjs';
import { IResponse } from '../../../../feature/models/response.model';

@Component({
    selector: 'jhi-edit-service',
    templateUrl: './edit-service.component.html',
    styleUrls: ['./edit-service.component.scss'],
    standalone: false
})
export class EditServiceComponent implements OnInit, OnDestroy {
  id: any;
  postPage: any;
  postSize: any;
  dataInput: Service;
  subs1: Subscription = new Subscription;
  subs2: Subscription = new Subscription;
  constructor(private route: ActivatedRoute, private serviceService: ServiceService,
    private toastrService: ToastrService, private router: Router) {

  }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.postPage = this.route.snapshot.queryParamMap.get('page');
    this.postSize = this.route.snapshot.queryParamMap.get('size');
    this.subs2 = this.serviceService.getId(this.id).subscribe((data: IResponse) => {
      if (data.error) {
        this.toastrService.error('مشکلی رخ داده ');
      } else {
        
        this.dataInput = JSON.parse(JSON.stringify( data.response));
        console.log('dataInput 00==',this.dataInput);
      }
    },
      () => this.toastrService.error('مشکلی رخ داده '));
  }

  goBack() {
    this.router.navigate(['/panel/services'], { queryParams: { page: this.postPage, size: this.postSize } });
  }

  editProduct($event:any) {
    this.subs1 = this.serviceService.edit($event).subscribe(data => {
      if (data) {
        this.toastrService.success('سرویس آپدیت شد', 'تایید');
        this.router.navigate(['/panel/services']);
      }
    },
      () => this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد'));
  }

  ngOnDestroy() {
    this.subs1?.unsubscribe();
    this.subs2?.unsubscribe();
  }
}
