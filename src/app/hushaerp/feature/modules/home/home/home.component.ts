import { Component, Input, OnInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { Home } from '../../../models/home';
import AOS from 'aos';
import { DirectionService } from '../../../services/direction.service';
import { Router } from '@angular/router';
import { SweetAlert2Service } from 'src/app/hushaerp/feature/services/sweet-alert2.service';
import { ServiceType } from '../../../models/serviceType';
import { Blog } from '../../../models/blog';
import { Subscription } from 'rxjs';
import { environment } from 'src/environments/environment';

@Component({
    selector: 'jhi-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
    standalone: false
})
export class HomeComponent implements OnInit, OnDestroy {
  imageCdnUrl = environment.CDN;
  cdnUrl = environment.CDN + 'svg/';
  sub1!: Subscription;
  @Input() config: any;
  @Input() configNews: any;
  @Input() configAdverb: any;
  @Input() adverbCards!: Home[];
  @Input() dataProducts!: ServiceType[];
  @Input() dataBlogs!: Blog[];
  @Input() abouts!: Home[];
  @ViewChild('videoPlayer') videoplayer!: ElementRef;
  rightDir: boolean = false;
  @ViewChild('scroll', { read: ElementRef }) public scroll!: ElementRef<any>;
  constructor(private directionService: DirectionService,
    private sweetAlert: SweetAlert2Service,
    private router: Router) {

  }

  ngOnInit(): void {
    AOS.init({
      once: false,
    });
    this.sub1 = this.directionService.currentDirection.subscribe(dir => {
      this.rightDir = dir !== 'ltr';
    });
  }

  open(id: number) {
    this.router.navigate(['services', id]);
  }

  scrollto() {
    document.querySelector('#about')!.scrollIntoView({ behavior: 'smooth' });
  }

  goToBlog(id: number) {
    this.router.navigate(['blog', id]);
  }

  playVideo() {
    this.sweetAlert.videoAlert({
      html:
        '<video class="video-wrapper mt-4" #videoPlayer  controls>\n' +
        '  <source src="http://hushasoft.ir/dn/temp/hushaerp.mp4" type="video/mp4">\n' +
        '  Your browser does not support the video tag.\n' +
        '</video>',
      showConfirmButton: false,
      showCloseButton: true,
      showCancelButton: false,
      closeOnClickOutside: true,
      focusConfirm: false,
      focusClose: false,
    });
  }

  ngOnDestroy() {
    this.sub1?.unsubscribe();
  }
}
