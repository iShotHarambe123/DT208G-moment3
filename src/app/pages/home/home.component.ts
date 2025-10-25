import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-content">
            <h1>Enhetskonverterare</h1>
            <p>Konvertera enkelt mellan meter/fot och Celsius/Fahrenheit med denna enkla applikation byggd i Angular.</p>
            <div class="hero-actions">
              <a routerLink="/converter" class="btn btn-primary">Börja konvertera</a>
              <a routerLink="/about" class="btn btn-secondary">Läs mer</a>
            </div>
          </div>
          
          <div class="hero-image">
            <img src="assets/image1.png" 
                 alt="Konverteringsverktyg teckning">
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./home.component.scss']
})
export class HomeComponent { }