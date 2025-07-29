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
  selector: 'app-exit-hostel',
  templateUrl: './exit-hostel.component.html',
  styleUrls: ['./exit-hostel.component.css'],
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
export class ExitHostelComponent implements OnInit {
  exitForm: FormGroup;
  exitSuccess = false;

  constructor(private fb: FormBuilder) {
    this.exitForm = this.fb.group({
      name: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      dateOfJoining: ['', Validators.required],
      dateOfExit: ['', Validators.required],
      returnedDepositAmount: ['', [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit() {}

  onSubmit() {
    if (this.exitForm.valid) {
      // Simulate exit processing
      this.exitSuccess = true;
      this.exitForm.reset();
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        this.exitSuccess = false;
      }, 5000);
    }
  }
}