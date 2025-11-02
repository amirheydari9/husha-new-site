import {Observable} from 'rxjs';
import {HttpResponse} from '@angular/common/http';
// import {IUser} from 'src/app/core';
import { IUser } from 'src/app/core/user/user.model';

export interface ServiceInterface {
    query(req?: any): Observable<HttpResponse<IUser[]>>;
}
