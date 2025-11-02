import {Component, OnDestroy, OnInit} from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import {CategoryServiceService} from '../../../../feature/services/category-service.service';
import {Subscription} from 'rxjs';

@Component({
    selector: 'jhi-add-category-service',
    templateUrl: './add-category-service.component.html',
    styles: [],
    standalone: false
})
export class AddCategoryServiceComponent implements OnInit , OnDestroy{
subs1: Subscription;
  constructor(private servicesService: CategoryServiceService ,
              private toastrService: ToastrService ,
              private router: Router) { }

  ngOnInit(): void {
  }

    addCategory($event: any) {
     this.subs1 = this.servicesService.create($event).subscribe(data => {
            if (data) {
              this.toastrService.success('دسته بندی اضافه شد', 'تایید');
              this.router.navigate(['/panel/category-service']);
            }
          },
          () => this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد'));
    }

  ngOnDestroy() {
    this.subs1?.unsubscribe();
  }
}
