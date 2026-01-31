import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {crud} from './user/user'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,crud],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app-user');
}
