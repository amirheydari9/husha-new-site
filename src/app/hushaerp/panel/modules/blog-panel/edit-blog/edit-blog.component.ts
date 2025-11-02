import {Component, OnDestroy, OnInit} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import {BlogService} from '../../../../feature/services/blog.service';
import {Blog} from '../../../../feature/models/blog';
import {Subscription} from 'rxjs';

@Component({
    selector: 'jhi-edit-blog',
    templateUrl: './edit-blog.component.html',
    styles: [],
    standalone: false
})
export class EditBlogComponent implements OnInit , OnDestroy{
  id: any;
    postPage: any;
    postSize: any;
  dataInput: Blog;
  edit: any;
  subs1: Subscription;
  subs2: Subscription;
  constructor(private route: ActivatedRoute, private serviceService: BlogService,
              private toastrService: ToastrService, private router: Router) {
  }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.postPage = this.route.snapshot.queryParamMap.get('page');
    this.postSize =  this.route.snapshot.queryParamMap.get('size');
    this.subs1 = this.serviceService.getId(this.id).subscribe(data => {
      this.dataInput = data.response;
    });
  }

  editBlog($event) {
   this.subs2 = this.serviceService.edit($event).subscribe(data => {
     if (data) {
       this.toastrService.success('بلاگ آپدیت شد', 'تایید');
       this.router.navigate(['/panel/services']);
     }
   },
   () => this.toastrService.error('اطلاعات اشتباه است', 'تایید نشد'));
}

    goBack() {
        this.router.navigate(['/panel/blog'],
            {queryParams: {page: this.postPage , size : this.postSize}});
    }

  ngOnDestroy() {
    this.subs1?.unsubscribe();
    this.subs2?.unsubscribe();
  }
}
