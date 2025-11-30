import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RandomComponent } from './random/random.component';
import { ListComponent } from './list/list.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RandomComponent,ListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  message: string = 'Jakaś tam wiadomość';
}
