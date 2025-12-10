import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-appareil-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink], // ✅ Add RouterLink here
  templateUrl: './appareil-dashboard.html',
  styleUrls: ['./appareil-dashboard.scss']
})
export class AppareilDashboardComponent {
  appareils = [
    { name: 'Machine à laver', status: 'Allumé' },
    { name: 'Télévision', status: 'Éteint' },
    { name: 'Ordinateur', status: 'Allumé' }
  ];
}
