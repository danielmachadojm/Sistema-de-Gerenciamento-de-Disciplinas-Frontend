import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { HeaderComponent } from './components/template/header/header';
import { NavComponent } from './components/template/nav/nav';
import { FooterComponent } from './components/template/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    HeaderComponent,
    NavComponent,
    FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('gestao-programas-ui');
}
