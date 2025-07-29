import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-new-application',
  templateUrl: './new-application.component.html',
  styleUrls: ['./new-application.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule
  ]
})
export class NewApplicationComponent implements OnInit {
  applicationForm: FormGroup;
  selectedFile: File | null = null;
  submissionSuccess = false;

  constructor(private fb: FormBuilder) {
    this.applicationForm = this.fb.group({
      name: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(16), Validators.max(100)]],
      dateOfBirth: ['', Validators.required],
      address: ['', Validators.required],
      organization: ['', Validators.required],
      depositAmount: ['', [Validators.required, Validators.min(1000)]],
      dateOfJoining: ['', Validators.required]
    });
  }

  ngOnInit() {}

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length) {
      this.selectedFile = input.files[0];
    }
  }

  onSubmit() {
    if (this.applicationForm.valid && this.selectedFile) {
      // Simulate submission processing
      this.submissionSuccess = true;
      this.applicationForm.reset();
      this.selectedFile = null;
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        this.submissionSuccess = false;
      }, 5000);
    }
  }
}