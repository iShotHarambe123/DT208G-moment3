import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface ConversionResult {
  value: number;
  unit: string;
}

@Component({
  selector: 'app-converter',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="converter-page">
      <div class="container">
        <div class="converter-header">
          <h1>Enhetskonverterare</h1>
          <p>Konvertera enkelt mellan olika enheter med precision och snabbhet.</p>
        </div>

      <div class="converter-grid">
        <!-- Length Converter -->
        <div class="converter-card">
          <div class="converter-header-section">
            <h2>Längd</h2>
            <p>Meter ⟷ Fot</p>
          </div>
          
          <div class="converter-form">
            <div class="input-group">
              <div class="form-group">
                <label for="lengthValue">Värde:</label>
                <input 
                  type="number" 
                  id="lengthValue"
                  [(ngModel)]="lengthValue" 
                  (input)="convertLength()"
                  placeholder="Ange värde"
                  step="0.01">
              </div>
              
              <div class="form-group">
                <label for="lengthFromUnit">Från:</label>
                <select 
                  id="lengthFromUnit"
                  [(ngModel)]="lengthFromUnit" 
                  (change)="convertLength()">
                  <option value="meter">Meter (m)</option>
                  <option value="feet">Fot (ft)</option>
                </select>
              </div>
            </div>
            
            <div class="result-section">
              <div class="result-card" [class.has-result]="lengthResult !== null">
                <div class="result-value">
                  {{ lengthResult ? (lengthResult.value | number:'1.2-2') : '' }}
                </div>
                <div class="result-unit">
                  {{ lengthResult ? lengthResult.unit : '' }}
                </div>
              </div>
              
              <div class="conversion-info" *ngIf="lengthResult !== null">
                <small>
                  {{ lengthValue }} {{ getLengthUnitDisplay(lengthFromUnit) }} = 
                  {{ lengthResult ? (lengthResult.value | number:'1.2-2') : '' }} {{ lengthResult ? lengthResult.unit : '' }}
                </small>
              </div>
            </div>
          </div>
        </div>

        <!-- Temperature Converter -->
        <div class="converter-card">
          <div class="converter-header-section">
            <h2>Temperatur</h2>
            <p>Celsius ⟷ Fahrenheit</p>
          </div>
          
          <div class="converter-form">
            <div class="input-group">
              <div class="form-group">
                <label for="tempValue">Värde:</label>
                <input 
                  type="number" 
                  id="tempValue"
                  [(ngModel)]="tempValue" 
                  (input)="convertTemperature()"
                  placeholder="Ange temperatur"
                  step="0.1">
              </div>
              
              <div class="form-group">
                <label for="tempFromUnit">Från:</label>
                <select 
                  id="tempFromUnit"
                  [(ngModel)]="tempFromUnit" 
                  (change)="convertTemperature()">
                  <option value="celsius">Celsius</option>
                  <option value="fahrenheit">Fahrenheit</option>
                </select>
              </div>
            </div>
            
            <div class="result-section">
              <div class="result-card" [class.has-result]="tempResult !== null">
                <div class="result-value">
                  {{ tempResult ? (tempResult.value | number:'1.1-1') : '' }}
                </div>
                <div class="result-unit">
                  {{ tempResult ? tempResult.unit : '' }}
                </div>
              </div>
              
              <div class="conversion-info" *ngIf="tempResult !== null">
                <small>
                  {{ tempValue }} {{ getTempUnitDisplay(tempFromUnit) }} = 
                  {{ tempResult ? (tempResult.value | number:'1.1-1') : '' }} {{ tempResult ? tempResult.unit : '' }}
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>
  `,
  styleUrls: ['./converter.component.scss']
})
export class ConverterComponent {
  lengthValue: number | null = null;
  lengthFromUnit = 'meter';
  lengthResult: ConversionResult | null = null;

  tempValue: number | null = null;
  tempFromUnit = 'celsius';
  tempResult: ConversionResult | null = null;

  convertLength() {
    if (this.lengthValue === null || this.lengthValue === undefined) {
      this.lengthResult = null;
      return;
    }

    let result: number;
    let toUnit: string;

    if (this.lengthFromUnit === 'meter') {
      result = this.lengthValue * 3.28084;
      toUnit = 'fot';
    } else {
      result = this.lengthValue / 3.28084;
      toUnit = 'meter';
    }

    this.lengthResult = { value: result, unit: toUnit };
  }

  convertTemperature() {
    if (this.tempValue === null || this.tempValue === undefined) {
      this.tempResult = null;
      return;
    }

    let result: number;
    let toUnit: string;

    if (this.tempFromUnit === 'celsius') {
      result = (this.tempValue * 9 / 5) + 32;
      toUnit = 'F';
    } else {
      result = (this.tempValue - 32) * 5 / 9;
      toUnit = 'C';
    }

    this.tempResult = { value: result, unit: toUnit };
  }

  getLengthUnitDisplay(unit: string): string {
    return unit === 'meter' ? 'meter' : 'fot';
  }

  getTempUnitDisplay(unit: string): string {
    return unit === 'celsius' ? 'C' : 'F';
  }
}