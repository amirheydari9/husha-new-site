import {animate, state, style, transition, trigger} from '@angular/animations';

export const expandCollapse = trigger('expandCollapse', [
  state('collapse' , style({
    height: 0,
    overflow: 'hidden',
    opacity: 0,
  })),
  transition('collapse => expand' , [
    animate('300ms ease-out' , style({
      height: '*',
    })),
    animate('2s' , style({
      opacity: 1 ,
    }))
  ]),

  transition('expand => collapse' , [
    animate('300ms ease-in')
  ]),
]);
