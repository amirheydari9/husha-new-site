// const moment = require('moment');

import * as moment from "moment";

export function miladiToJalali(miladiDate: string): string {
  if (!miladiDate) {
    return '';
  }
  const miladi = new Date(miladiDate);
  const res = moment(miladi).toDate().toLocaleDateString('fa-IR', { year: 'numeric', month: '2-digit', day: '2-digit' });
  return res;
}
export function milisecondToJalali(milisecond: number): string {
  if (!milisecond) {
    return null;
  }
  const res = moment(milisecond).toDate().toLocaleDateString('fa-IR', { year: 'numeric', month: '2-digit', day: '2-digit'});
  return res;
}
export function milisecondToJalaliDT(milisecond: number): string {
  if (!milisecond) {
    return null;
  }
  const res = moment(milisecond).toDate().toLocaleDateString('fa-IR', { year: 'numeric', month: '2-digit', day: '2-digit', hour: 'numeric', minute: 'numeric' });
  return res;
}
export function getCurrentDate(): string {
  const res = moment(new Date()).toDate().toLocaleDateString('fa-IR', { year: 'numeric', month: '2-digit', day: '2-digit' });
  return res;
}
export function getCurrentMilisecondDate(): number {
  return new Date().getTime();
}
