import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';  // <-- needed for ngClass
import { FormsModule } from '@angular/forms';    // <-- needed for ngModel

@Component({
  selector: 'app-appareil',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appareil.html',
  styleUrls: ['./appareil.scss']
})
export class Appareil {
  @Input() appareilName!: string;
  @Input() appareilStatus!: boolean;

  getStatus(): string {
    return this.appareilStatus ? 'Allumé' : 'Éteint';
  }

  toggleStatus(): void {
    this.appareilStatus = true;
  }
}
