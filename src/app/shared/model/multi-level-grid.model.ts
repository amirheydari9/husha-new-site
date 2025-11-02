export interface IMultiLevelGrid {
    id?: number;
    code?: string;
    name?: string;
    level?: number;
    parent?: number;
    row?: number;
}

export class MultiLevelGrid implements IMultiLevelGrid {
    constructor(
        public id?: number,
        public code?: string,
        public name?: string,
        public level?: number,
        public parent?: number,
        public row?: number
    ) {}
}
