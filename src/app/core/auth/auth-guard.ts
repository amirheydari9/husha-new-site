import {
  CanActivate, CanActivateChild, CanLoad,
  Route, ActivatedRouteSnapshot, RouterStateSnapshot, Router, UrlTree
} from '@angular/router';
import { Injectable } from '@angular/core';
import { TokenService } from './token.service';
import { UserService } from '../user/user.service';
import { Observable } from 'rxjs';
@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate, CanActivateChild, CanLoad {
  constructor(private tokenService: TokenService, private router: Router, private userService: UserService) {
  }
  canActivateChild(childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
    return false;
  }
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
    if (this.tokenService.getToken()) {
      return true;
    } else {
      this.router.navigateByUrl('/signin');
      return false;
    }
  }
  // public canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
  //   if (this.tokenService.getToken()) {
  //     return true;
  //   } else {
  //     this.router.navigateByUrl('/signin');
  //   }
  // }
  // canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
  //   return this.canActivate(route, state);
  // }
  canLoad(route: Route): boolean {
    if (!this.tokenService.getToken()) {
      this.router.navigateByUrl('/signin');
      return false;
    }
    const inAdmin = this.userService.isAdmin();
    if (inAdmin) {
      return true;
    } else {
      this.router.navigate(['/home']);
    }
    return false;
  }
}
