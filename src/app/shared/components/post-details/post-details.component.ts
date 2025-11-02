import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { DirectionService } from '../../../hushaerp/feature/services/direction.service';
import { Subscription } from 'rxjs';
import { Blog } from '../../../hushaerp/feature/models/blog';


@Component({
    selector: 'app-post-details',
    templateUrl: './post-details.component.html',
    styleUrls: ['./post-details.component.scss'],
    standalone: false
})
export class PostDetailsComponent implements OnInit, OnDestroy {
  rightDirection: boolean = false;
  subs2: Subscription;
  @Input() dataInput!: Blog ;
  @Output() backButton: EventEmitter<any> = new EventEmitter<any>();
  constructor(private directionService: DirectionService) {
    this.subs2 = this.directionService.currentDirection.subscribe(dir => {
      this.rightDirection = dir !== 'ltr';
    });
  }

  ngOnInit(): void { }

  ngOnDestroy() {
    this.subs2?.unsubscribe();
  }

  goBack() {
    this.backButton.emit();
  }
}
