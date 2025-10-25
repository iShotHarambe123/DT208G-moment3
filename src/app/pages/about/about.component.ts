import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <div class="container">
      <div class="about-header">
        <h1>Om Projektet</h1>
        <p>Beskrivning av hur jag löste uppgiften och vad jag lärde mig.</p>
      </div>

      <div class="content-grid">
        <section class="card">
          <h2>Vad jag byggde</h2>
          <p>
            Detta är en Angular-webbapplikation för enhetskonvertering som är skapad för Moment 3 - Angular I i kursen DT208G Programmering i TypeScript. 
            Appen kan konvertera mellan meter/fot och Celsius/Fahrenheit.
          </p>
          
          <h3>Funktioner:</h3>
          <ul>
            <li>Responsiv design för mobil och desktop</li>
            <li>Konvertering mellan meter och fot</li>
            <li>Konvertering mellan Celsius och Fahrenheit</li>
            <li>Navigation med Angular Router</li>
            <li>Moderna komponenter med TypeScript</li>
          </ul>
        </section>

        <section class="card">
          <h2>Teknologier jag använde</h2>
          <div class="tech-grid">
            <div class="tech-item">
              <h4>Frontend</h4>
              <ul>
                <li>Angular 17</li>
                <li>TypeScript</li>
                <li>SCSS</li>
                <li>HTML5</li>
              </ul>
            </div>
            
            <div class="tech-item">
              <h4>Verktyg</h4>
              <ul>
                <li>Angular CLI</li>
                <li>Git</li>
                <li>VS Code</li>
                <li>npm</li>
              </ul>
            </div>
          </div>
        </section>

        <section class="card">
          <h2>Vad jag lärde mig</h2>
          <ul>
            <li>Hur man bygger komponenter i Angular</li>
            <li>Att använda TypeScript för typsäkerhet</li>
            <li>Routing mellan olika sidor</li>
            <li>Formulärhantering med ngModel</li>
          </ul>
          
          <h3>Utmaningar:</h3>
          <p>
            Det svåraste var att förstå hur Angular fungerar i början. TypeScript var också fortfarande relativt nytt för mig, 
            men nu förstår jag varför det är bra att ha typer.
          </p>
        </section>
      </div>
    </div>
  `,
  styleUrls: ['./about.component.scss']
})
export class AboutComponent { }