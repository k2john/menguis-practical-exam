import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form',
  standalone: true,
  templateUrl: './form.component.html',
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FormComponent {
  name = '';
  email = '';
  inquiryType = 'General Inquiry';
  message = '';
  submitted = false;

  submitForm(): void {
    this.submitted = true;
  }
}
