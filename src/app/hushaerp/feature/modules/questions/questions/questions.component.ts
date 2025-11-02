import { Component, Input, OnInit } from '@angular/core';
import { Questions } from '../../../models/questions';
import { DirectionService } from '../../../services/direction.service';
import { Category } from '../../../models/category';
import { Subscription } from 'rxjs';
import { QuestionsService } from '../../../services/questions.service';
import { QuestionFilter } from '../../../models/question-filter.model';
import { IResponse } from '../../../models/response.model';
import { ActivatedRoute } from '@angular/router';
import {expandCollapse} from '../../../../../shared/util/animations';
import {environment} from '../../../../../../environments/environment';
@Component({
    selector: 'jhi-questions',
    templateUrl: './questions.component.html',
    styleUrls: ['./questions.component.scss'],
    animations: [expandCollapse],
    standalone: false
})
export class QuestionsComponent implements OnInit {
  imageCdnUrl = environment.CDN + '/images/';
  cdnUrl = environment.CDN + '/NewIcons/';
  questionsData: QuestionFilter[];
  public isExpanded: Array<boolean>;
  subs2: Subscription;
  rightDirection: boolean;
  selected: any;
  filtered: Questions[];
  search: string = '';
  serviceId: number;
  constructor(private questionsService: QuestionsService, private directionService: DirectionService, private activatedRoute: ActivatedRoute) {
  }
  ngOnInit(): void {
    this.serviceId = this.activatedRoute.snapshot.params['serviceId'];
    this.getQuestions();
    this.directionService.currentDirection.subscribe(dir => {
      this.rightDirection = dir !== 'ltr';
    });
  }
  expandButton($event, obj, i) {
    this.isExpanded[i] = !this.isExpanded[i];
  }
  getQuestions(search: string = '') {
    this.subs2 = this.questionsService.getQuestions(this.serviceId, search).subscribe((data: IResponse) => {
      this.questionsData = data.response;
      this.isExpanded = new Array(this.questionsData.length);
    });
  }
  ngOnDestroy() {
    this.subs2?.unsubscribe();
  }
  keypress(event): void {
    if (event.keyCode == 13) {
      this.searchEvent();
    }
  }
  searchEvent() {
    if (!this.search) {
      return;
    }
    this.getQuestions(this.search);
  }
}
