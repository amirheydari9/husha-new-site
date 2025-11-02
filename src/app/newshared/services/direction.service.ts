import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Subject, BehaviorSubject, Observable } from "rxjs";
import { TranslateService } from '@ngx-translate/core';

@Injectable({ providedIn: 'root' })
export class DirectionService {

    private dir = new BehaviorSubject<string>('rtl');
    currentDirection = this.dir.asObservable();
    constructor(private http: HttpClient, private translateService: TranslateService) { }

    setDirection(direction: string) {
        this.dir.next(direction);
    }
    getDirection() {
        return this.dir.value;
    }
    getAlign(inverse = false) {
        if (inverse) {
            return (this.isRightDir() ? 'left' : 'right');
        }
        return (this.isRightDir() ? 'right' : 'left');
    }
    isRightDir() {
        return (this.getDirection() == 'rtl');
    }
}
