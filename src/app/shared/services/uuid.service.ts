import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UuidService {
 generateUUID() {
  const uuidString = String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx')
    .replace(/[xy]/g, (character) => {
      const random = (Math.random() * 16) | 0;
      const value = character === 'x' ? random : (random & 0x3) | 0x8;
      return value.toString(16);
    });

  return parseInt(uuidString.replace(/\D/g, '').slice(0, 15), 10);
}

  constructor() { }
  }
  

