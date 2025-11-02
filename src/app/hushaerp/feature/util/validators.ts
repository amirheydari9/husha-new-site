import { ValidatorFn} from '@angular/forms';

export function match(a: string, b: string): ValidatorFn {
    return group => {
        if (group.value[a] === group.value[b]) {
            return null;
        }
        const control = group.get(b);
        control.setErrors({match: true});
    };
}
