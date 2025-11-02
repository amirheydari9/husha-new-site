import {Component, OnInit} from '@angular/core';
import {Router, ActivatedRouteSnapshot, NavigationEnd} from '@angular/router';

import {Title} from '@angular/platform-browser';
import {DirectionService} from 'src/app/newshared/services/direction.service';
import {TranslateService} from '@ngx-translate/core';

@Component({
    selector: 'jhi-main',
    templateUrl: './main.component.html',
    standalone: false
})
export class JhiMainComponent implements OnInit {
    // direction = 'rtl';

    constructor(
      // public dirService: DirectionService,
      //           translate: TranslateService,
      //           private titleService: Title, private router: Router
    ) {
        // translate.addLangs(['en', 'klingon']);
        // translate.setDefaultLang('en');
        // translate.use('en');
    }

    // private getPageTitle(routeSnapshot: ActivatedRouteSnapshot) {
    //     let title: string = routeSnapshot.data && routeSnapshot.data['pageTitle'] ? routeSnapshot.data['pageTitle'] : 'HushaERP : مجتمع ابری هوشا';
    //     if (routeSnapshot.firstChild) {
    //         title = this.getPageTitle(routeSnapshot.firstChild) || title;
    //     }
    //     return title;
    // }

    ngOnInit() {
        // this.router.events.subscribe(event => {
        //     if (event instanceof NavigationEnd) {
        //         this.titleService.setTitle(this.getPageTitle(this.router.routerState.snapshot.root));
        //     }
        // });
        //
        // this.dirService.currentDirection.subscribe(dir => {
        //     this.direction = dir;
        //     document.getElementsByTagName('html')[0].setAttribute('dir', this.direction);
        // });
    }
}
