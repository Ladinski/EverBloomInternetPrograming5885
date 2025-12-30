import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactComponent {
  name = '';
  email = '';
  message = '';
  isSubmitting = false;
  submitSuccess = false;
  submitError = '';

  constructor(private contactService: ContactService, private cdr: ChangeDetectorRef) {}

  onSubmit(): void {
    if (!this.name || !this.email || !this.message) {
      this.submitError = 'Please fill in all fields.';
      return;
    }

    this.isSubmitting = true;
    this.submitError = '';

    const formData = {
      name: this.name,
      email: this.email,
      message: this.message,
    };

    this.contactService.submitContactMessage(formData).subscribe({
      next: (response) => {
        console.log('Message submitted successfully:', response);
        this.submitSuccess = true;
        this.isSubmitting = false;
        // Reset form
        this.name = '';
        this.email = '';
        this.message = '';
        this.cdr.markForCheck();
        // Clear success message after 3 seconds
        setTimeout(() => {
          this.submitSuccess = false;
          this.cdr.markForCheck();
        }, 3000);
      },
      error: (err) => {
        console.error('Error submitting message:', err);
        console.error('Error details:', err.error, 'Status:', err.status);
        this.submitError = err.error?.message || 'Failed to submit message. Please try again.';
        this.isSubmitting = false;
        this.cdr.markForCheck();
      }
    });
  }
}
