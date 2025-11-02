import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
// import { ResGuideline } from 'src/app/hushaerp/feature/models/res-guideline.model';
// import { SweetAlert2Service } from 'src/app/hushaerp/feature/services/sweet-alert2.service';
// import { DATA } from 'src/app/public/data';
import { GuidelinesService } from '../../../feature/services/guidelines.service';
import {ResGuideline} from '../../../feature/models/res-guideline.model';
import {DATA} from '../../../../public/data';
import {SweetAlert2Service} from '../../../feature/services/sweet-alert2.service';

@Component({
    selector: 'app-guideline-panel',
    templateUrl: './guideline-panel.component.html',
    styleUrls: ['./guideline-panel.component.scss'],
    standalone: false
})
export class GuidelinePanelComponent implements OnInit {

  config: any;
  subs1!: Subscription;
  sub2!: Subscription;
  sub3: Subscription;
  guidelines: ResGuideline[] ;
  statusData = DATA.status;

  constructor(private guidelinesService: GuidelinesService,
    private router: Router,
    private route: ActivatedRoute,
    private toastrService: ToastrService,
    private sweetAlert: SweetAlert2Service) {
    this.config = {
      currentPage: 1,
      itemsPerPage: 10,
      totalItems: 0
    };
    this.sub3 = route.queryParams.subscribe(
      params => {
        this.config.currentPage = params['page'] ? params['page'] : 1;
        this.config.itemsPerPage = params['size'] ? params['size'] : this.config.itemsPerPage;
      });
  }

  ngOnInit(): void {
    this.loadData(this.config.currentPage, this.config.itemsPerPage);
  }
  pageChange(newPage: number) {
    this.router.navigate(['/panel/blog'],
      { queryParams: { page: newPage, size: this.config.itemsPerPage } });
    this.loadData(newPage, this.config.itemsPerPage);
  }
  loadData(pages: number, sizes: number) {
    this.subs1 = this.guidelinesService.getAllGuidelines(pages - 1, sizes).subscribe((data: any) => {
      this.guidelines = data.body.response;
      this.config.totalItems = data.headers.get('x-total-count');
    });
  }

  edit(id: number) {
    this.router.navigate([`/panel/guideline/action/${id}`],
      { queryParams: { page: this.config.currentPage, size: this.config.itemsPerPage } });
  }

  delete(id: any) {
    this.sweetAlert.customAlert({
      text: 'مورد حذف شود ؟',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر'
    }).then((result: any) => {
      if (result.value) {
       this.guidelinesService.removeGuideline(id).subscribe(() => {
          this.toastrService.success('اطلاعات حذف شد', 'تایید');
          this.loadData(this.config.currentPage, this.config.itemsPerPage);
        }, () => this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد'));
      }
    });
  }

  ngOnDestroy() {
    this.subs1?.unsubscribe();
    this.sub2?.unsubscribe();
    this.sub3?.unsubscribe();
  }
  public getStatus(status: number): string {
    return this.statusData.find(val => val.value == status).title
  }
}
