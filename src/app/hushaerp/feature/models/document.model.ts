export class TheDocument {
    id?: number;
    data?: string;
    name?: string;
    title?: string;
    priority?: number;
    link?: string;
    public constructor(init?: Partial<TheDocument>) {
        Object.assign(this, init);
    }
}
