import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Appareil } from './appareil/appareil';
import { NgFor, NgClass } from '@angular/common';
import { AppareilService } from './services/appareil'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Appareil, NgFor, NgClass],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App implements OnInit {
  protected readonly title = signal('devices');
  appareilList: any[] = [];
  allumeToutDisabled = true;

  constructor(private appareilService: AppareilService) {} // ✅ Inject service

  ngOnInit(): void {
    this.appareilList = this.appareilService.getAppareils();

    setTimeout(() => {
      this.allumeToutDisabled = false;
    }, 4000);
  }

  allumerTout() {
    this.appareilService.switchOnAll();
    console.log("Tous les appareils ont été allumés !");
  }

  eteindreTout() {
    if (confirm("Etes-vous sûr de vouloir éteindre tous vos appareils ?")) {
      this.appareilService.switchOffAll();
      console.log("Tous les appareils ont été éteints !");
    }
  }

  onSwitchOneOn(i: number) {
    this.appareilService.switchOneOn(i);
  }

  onSwitchOneOff(i: number) {
    this.appareilService.switchOneOff(i);
  }
}
