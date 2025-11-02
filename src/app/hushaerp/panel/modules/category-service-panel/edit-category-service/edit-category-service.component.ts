import {Component, OnDestroy, OnInit} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import {CategoryServiceService} from '../../../../feature/services/category-service.service';
import {Category} from '../../../../feature/models/category';
import {Subscription} from 'rxjs';

@Component({
    selector: 'jhi-edit-category-service',
    templateUrl: './edit-category-service.component.html',
    styles: [],
    standalone: false
})
export class EditCategoryServiceComponent implements OnInit , OnDestroy{
  id: any;
  dataInput: Category;
  subs1: Subscription;
  subs2: Subscription;
  constructor(private rout: ActivatedRoute, private serviceService: CategoryServiceService,
              private toastrService: ToastrService, private router: Router) { }

  ngOnInit(): void {
    this.id = this.rout.snapshot.paramMap.get('id');
    this.subs1 = this.serviceService.getId(this.id).subscribe((data: any) => {
      this.dataInput = data.result;
    });
  }

    editCategory($event: any) {
     this.subs2 = this.serviceService.edit($event).subscribe(data => {
            if (data) {
              this.toastrService.success('دسته بندی آپدیت شد', 'تایید');
              this.router.navigate(['/panel/category-service']);
            }
          },
          () => this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد'));
    }

  ngOnDestroy() {
    this.subs1?.unsubscribe();
    this.subs2?.unsubscribe();
  }
}
