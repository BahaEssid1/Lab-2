import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AppareilService {
  appareilList = [
    { name: "Machine à laver", status: false },
    { name: "Tv", status: true },
    { name: "Climatiseur", status: false },
    { name: "PC", status: true },
    { name: "Micro onde", status: false },
    { name: "Four", status: true },
    { name: "Aspirateur", status: false },
  ];

  getAppareils() {
    return this.appareilList;
  }

  switchOnAll() {
    this.appareilList.forEach(a => a.status = true);
  }

  switchOffAll() {
    this.appareilList.forEach(a => a.status = false);
  }

  switchOneOn(index: number) {
    this.appareilList[index].status = true;
  }

  switchOneOff(index: number) {
    this.appareilList[index].status = false;
  }
}
