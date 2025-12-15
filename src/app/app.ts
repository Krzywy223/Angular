import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RandomComponent } from './random/random.component';
import { ListComponent } from './list/list.component';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RandomComponent, ListComponent, MatToolbarModule, MatCardModule, MatDividerModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  message: string = 'Jakaś tam wiadomość';
}
