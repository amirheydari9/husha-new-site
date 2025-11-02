import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
import { forkJoin } from 'rxjs';
import { BlogService } from '../../services/blog.service';
import { ServiceService } from '../../services/service.service';

@Injectable({
  providedIn: 'root'
})
export class HomeResolverService implements Resolve<any> {
  constructor(private productService: ServiceService, private blogService: BlogService) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return forkJoin(
      this.productService.get(0, 100),
      this.blogService.getAllForShow(0, 10)
    )
  }
}