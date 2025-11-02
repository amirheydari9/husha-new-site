import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { Blog } from '../../../hushaerp/feature/models/blog';
import { Subscription } from 'rxjs';
import { DirectionService } from '../../../hushaerp/feature/services/direction.service';
import {environment} from '../../../../environments/environment';

@Component({
    selector: 'app-post-list',
    templateUrl: './post-list.component.html',
    styleUrls: ['./post-list.component.scss'],
    standalone: false
})
export class PostListComponent implements OnInit, OnDestroy {
  imageCdnUrl = environment.CDN;
  cdnUrl = environment.CDN + 'svg/';
  @Input() blogData: Blog[] = [];
  @Input() config: any;
  @Output() perPage: EventEmitter<any> = new EventEmitter<any>();
  @Output() seeMore: EventEmitter<any> = new EventEmitter<any>();
  rightDirection: boolean = false;
  subs1: Subscription = new Subscription;
  constructor(private directionService: DirectionService) { }

  ngOnInit(): void {

    this.subs1 = this.directionService.currentDirection.subscribe(dir => {
      this.rightDirection = dir !== 'ltr';
    });
  }

  pageChange(newPage: number) {
    this.perPage.emit(newPage);
  }

  seePost(id: number) {
    this.seeMore.emit(id);
  }

  ngOnDestroy() {
    this.subs1?.unsubscribe();
  }


}
