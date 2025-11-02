import {Component, OnDestroy, OnInit} from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import {ServiceService} from '../../../../feature/services/service.service';
import {Subscription} from 'rxjs';

@Component({
    selector: 'jhi-add-service',
    templateUrl: './add-service.component.html',
    styleUrls: ['./add-service.component.scss'],
    standalone: false
})
export class AddServiceComponent implements OnInit , OnDestroy{
  subs1: Subscription;
  constructor(private servicesService: ServiceService ,
              private toastrService: ToastrService ,
              private router: Router) { }

  ngOnInit(): void {
  }

  addProduct($event) {

   this.subs1 = this.servicesService.create($event).subscribe(data => {
          if (data) {
            this.toastrService.success('سرویس اضافه شد', 'تایید');
            this.router.navigate(['/panel/services']);
          }
        },
        () => this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد'));
  }

    goBack() {
        this.router.navigate(['/panel/services']);
    }
  ngOnDestroy() {
    this.subs1?.unsubscribe();
  }
}
