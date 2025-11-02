import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ServiceService } from '../../../../feature/services/service.service';
import { ServiceType } from '../../../../feature/models/serviceType';
import { Subscription } from 'rxjs';
import {DATA} from '../../../../../public/data';
import {SweetAlert2Service} from '../../../../feature/services/sweet-alert2.service';


@Component({
    selector: 'jhi-services-panel',
    templateUrl: './services-panel.component.html',
    styleUrls: ['./services-panel.component.scss'],
    standalone: false
})
export class ServicesPanelComponent implements OnInit, OnDestroy {
  dataInput: ServiceType[];
  emitData: ServiceType;
  config: any;
  subs1: Subscription;
  subs2: Subscription;
  statusData = DATA.serviceStatus;
  constructor(private router: Router,
    private route: ActivatedRoute,
    private service: ServiceService,
    private toastrService: ToastrService,
    private sweetAlert: SweetAlert2Service
  ) {
    this.emitData = new ServiceType();
    this.config = {
      currentPage: 1,
      itemsPerPage: 10,
      totalItems: 0
    };
    route.queryParams.subscribe(
      params => {
        this.config.currentPage = params['page'] ? params['page'] : 1;
        this.config.itemsPerPage = params['size'] ? params['size'] : this.config.itemsPerPage;
      });
  }
  ngOnInit(): void {
    this.loadData(this.config.currentPage, this.config.itemsPerPage);
  }

  loadData(pages, sizes) {
    this.subs1 = this.service.get(pages - 1, sizes).subscribe((data: any) => {
      this.dataInput = data.response;
      this.config.totalItems = this.dataInput.length;
    });

  }
  pageChange(newPage: number) {
    this.router.navigate(['/panel/services'],
      { queryParams: { page: newPage, size: this.config.itemsPerPage } });
    this.loadData(newPage, this.config.itemsPerPage);
  }

  edit(id: number) {
    this.router.navigate([`/panel/services/edit-service/${id}`],
      { queryParams: { page: this.config.currentPage, size: this.config.itemsPerPage } });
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
          this.toastrService.success('سرویس حذف شد', 'تایید');
          this.loadData(this.config.currentPage, this.config.itemsPerPage);
        }, () => this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد'));
      }
    });
  }
  ngOnDestroy() {
    this.subs1?.unsubscribe();
    this.subs2?.unsubscribe();
  }


  ActiveSiteShow(data) {
    // console.log(data);
    this.emitData = data;
    // let categories = [];
    // for(let i =0 ; i< data.categories.length; i++){
    //   categories.push(data.categories[i].id);
    // }
    // this.emitData.id = data.id;
    // this.emitData.description = data.description;
    // this.emitData.isActive = true;
    // this.emitData.menuOrder = data.menuOrder;
    // this.emitData.title = data.title;
    // this.emitData.status = data.status;
    // this.emitData.categories = categories;
    // this.emitData.serviceTypeId = data.serviceType.id;
    // this.emitData.siteShow = data.siteShow !== true;
    // console.log(this.emitData);
    this.service.edit(this.emitData).subscribe(result => {
      this.toastrService.success('نمایش در سایت اصلاح شد', 'تایید');
      this.loadData(this.config.currentPage, this.config.itemsPerPage);
    }, () => this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد'));
  }
  public getStatus(status: number): string {
    return this.statusData.find(val => val.value == status).title
  }
}
