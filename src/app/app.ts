import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Gym} from './gym/gym';

@Component({
  selector: 'app-root',
  imports: [Gym],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('gymwebsite');
}

