import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject, BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class LanguageService {

    private lang: Subject<string> = new BehaviorSubject<string>('fa');
    currentLanguage = this.lang.asObservable();
    constructor() { }
    setLang(language: string) {
        this.lang.next(language);
    }
}
