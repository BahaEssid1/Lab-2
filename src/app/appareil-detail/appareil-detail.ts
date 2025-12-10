import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-appareil-detail',
  templateUrl: './appareil-detail.html',
  styleUrls: ['./appareil-detail.scss']
})
export class AppareilDetailComponent {
  id: number = 0;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.id = +this.route.snapshot.params['id']; // get id from URL
  }
}
