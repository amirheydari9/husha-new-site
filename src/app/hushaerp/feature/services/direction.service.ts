import { BehaviorSubject, Subject } from 'rxjs';
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class DirectionService {
  private dir: Subject<string> = new BehaviorSubject<string>(this.getValue());
  currentDirection = this.dir.asObservable();
  constructor(@Inject(PLATFORM_ID) private platformId: object) { }
  setDirection(direction: string) {
    localStorage.setItem('currentDirection', JSON.stringify(direction));
    this.dir.next(direction);
  }
  getValue() {
    if (isPlatformBrowser(this.platformId)) { // for SSR
      return JSON.parse(localStorage.getItem('currentDirection')) || 'rtl';
    }
  }
}
