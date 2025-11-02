import {Component, OnDestroy, OnInit} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { SweetAlert2Service } from 'src/app/hushaerp/feature/services/sweet-alert2.service';
import {CategoryServiceService} from '../../../../feature/services/category-service.service';
import {Subscription} from 'rxjs';
import {Category} from '../../../../feature/models/category';

@Component({
    selector: 'jhi-category-service-panel',
    templateUrl: './category-service-panel.component.html',
    styles: [],
    standalone: false
})
export class CategoryServicePanelComponent implements OnInit , OnDestroy{
  dataInput: Category[];
  subs1: Subscription;
  subs2: Subscription;
  constructor(private router: Router,
              private  route: ActivatedRoute ,
              private service: CategoryServiceService,
              private toastrService: ToastrService,
              private sweetAlert: SweetAlert2Service) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.subs1 = this.service.getAllCategories().subscribe( data => {
      this.dataInput = data.response;
    });

  }

  edit(id: number) {
    this.router.navigate([`/panel/category-service/edit-category/${id}`]);
  }

  delete(id: number) {
    this.sweetAlert.customAlert({
      text: 'مورد حذف شود ؟',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر'
    }).then(result => {
      if (result.value) {
       this.subs2 = this.service.delete(id).subscribe(() => {
          this.toastrService.success('دسته بندی حذف شد', 'تایید');
          this.loadData();
        } , () => this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد'));
      }
    });
  }

  ngOnDestroy() {
    this.subs1?.unsubscribe();
    this.subs2?.unsubscribe();
  }
}
