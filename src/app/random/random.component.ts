import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RandomService } from '../random';

import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-random',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatChipsModule],
  templateUrl: './random.component.html',
  styleUrl: './random.component.css',
})
export class RandomComponent {
  @Input() max: number = 200;

  currentValue: number | null = null;
  comment: string = '';
  commentColor: string = '';

  constructor(private randomService: RandomService) {}

  generate(): void {
    this.currentValue = this.randomService.getRandom(this.max);

    if (this.currentValue <= 0.5 * this.max) {
      this.comment = `Liczba ${this.currentValue} jest ≤ 0.5 * ${this.max}`;
      this.commentColor = 'green';
    } else {
      this.comment = `Liczba ${this.currentValue} jest > 0.5 * ${this.max}`;
      this.commentColor = 'red';
    }
  }
}
