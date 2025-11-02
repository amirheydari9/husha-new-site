// import {IMethodAuthority} from 'app/shared/model//method-authority.model';

import { IMethodAuthority } from './method-authority.model';

export interface IClassAuthority {
    id?: number;
    name?: string;
    path?: string;
    methodAuthorities?: IMethodAuthority[];
    authorityAccess?: boolean;
    parentId?: number;
}

export class ClassAuthority implements IClassAuthority {
    constructor(
        public id?: number,
        public name?: string,
        public path?: string,
        public methodAuthorities?: IMethodAuthority[],
        public authorityAccess?: boolean,
        public parentId ?: number
    ) {
    }
}
