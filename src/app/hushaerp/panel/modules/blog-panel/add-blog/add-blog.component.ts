import { Component, OnDestroy, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { BlogService } from '../../../../feature/services/blog.service';
import { Subscription } from 'rxjs';

@Component({
    selector: 'jhi-add-blog',
    templateUrl: './add-blog.component.html',
    styles: [],
    standalone: false
})
export class AddBlogComponent implements OnInit, OnDestroy {
  subs1: Subscription;
  constructor(private servicesService: BlogService,
    private toastrService: ToastrService,
    private router: Router) { }

  ngOnInit(): void {
  }

  addBlogs($event) {
    this.subs1 = this.servicesService.create($event).subscribe(data => {
      if (data.error) {
        this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد');
        return;
      }
      this.toastrService.success('بلاگ اضافه شد', 'تایید');
      this.router.navigate(['/panel/blog']);
    },
      () => this.toastrService.error('  مشکلی رخ داده است', 'تایید نشد'));
  }

  goBack() {
    this.router.navigate(['/panel/blog']);
  }

  ngOnDestroy() {
    this.subs1?.unsubscribe();
  }
}
