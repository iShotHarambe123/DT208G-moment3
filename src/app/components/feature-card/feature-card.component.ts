import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-feature-card',
  standalone: true,
  template: `
    <div class="feature-card">
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
    </div>
  `,
  styleUrls: ['./feature-card.component.scss']
})
export class FeatureCardComponent {
  @Input() title = '';
  @Input() description = '';
}