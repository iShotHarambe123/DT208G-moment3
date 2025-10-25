import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="container">
        <nav class="footer-nav">
          <a routerLink="/" class="footer-link">Hem</a>
          <a routerLink="/converter" class="footer-link">Konverterare</a>
          <a routerLink="/about" class="footer-link">Om Projektet</a>
        </nav>
      </div>
    </footer>
  `,
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent { }