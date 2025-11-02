
export class User {
    id?: number;
    email?: string;
    name?: string;
    family?: string;
    password?: string;
    phone?: string;
    roles?: string;
    username?: string;
    public constructor(init?: Partial<User>) {
        Object.assign(this, init);
    }
}
