import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-cards',
  standalone: true,
  templateUrl: './cards.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CardsComponent {}
