// import {ClassAuthority} from 'app/shared/model/class-authority.model';

import { ClassAuthority } from './class-authority.model';

export interface IMethodAuthority {
    id?: number;
    name?: string;
    path?: string;
    requestType?: string;
    argumentCount?: number;
    action?: string;
    desc?: string;
    entityName?: string;
    authorityAccess?: boolean;
    classAuthority?: ClassAuthority;
}

export class MethodAuthority implements IMethodAuthority {
    constructor(
        public id?: number,
        public name?: string,
        public path?: string,
        public requestType?: string,
        public argumentCount?: number,
        public action?: string,
        public desc?: string,
        public entityName?: string,
        public authorityAccess?: boolean,
        public classAuthority?: ClassAuthority
    ) {
    }
}
