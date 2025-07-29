import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface Facility {
  title: string;
  description: string;
}

interface Testimonial {
  text: string;
  name: string;
  title: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    RouterModule
  ]
})
export class HomeComponent implements OnInit {
  contactForm: FormGroup;
  contactSubmitted = false;

  facilities: Facility[] = [
    {
      title: '3 Meals a Day',
      description: 'Enjoy nutritious breakfast, lunch, and dinner prepared by our skilled chefs using fresh ingredients.'
    },
    {
      title: 'Free Wi-Fi',
      description: 'Stay connected with high-speed internet available throughout the hostel premises.'
    },
    {
      title: 'Air Conditioning',
      description: 'All rooms are equipped with air conditioning units to ensure comfort regardless of the weather.'
    },
    {
      title: 'Washing Machine',
      description: 'On-site laundry facilities available for all residents to use at their convenience.'
    },
    {
      title: 'Freezer',
      description: 'Common kitchen area with freezers and refrigerators for storing your food items.'
    },
    {
      title: 'Television',
      description: 'Common area equipped with large screen TVs for entertainment and relaxation.'
    }
  ];

  testimonials: Testimonial[] = [
    {
      text: 'Living at Sunrise Hostel has been an amazing experience. The facilities are top-notch and the staff is extremely helpful.',
      name: 'Arjun Sharma',
      title: 'Engineering Student'
    },
    {
      text: 'I\'ve stayed in many hostels, but none compare to the comfort and amenities provided here. Truly a home away from home!',
      name: 'Priya Patel',
      title: 'IT Professional'
    },
    {
      text: 'The community feeling at Sunrise Hostel is what makes it special. I\'ve made lifelong friends during my stay here.',
      name: 'Rahul Gupta',
      title: 'Medical Intern'
    }
  ];

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      contactName: ['', Validators.required],
      contactEmail: ['', [Validators.required, Validators.email]],
      contactMessage: ['', Validators.required]
    });
  }

  ngOnInit() {}

  onContactSubmit() {
    if (this.contactForm.valid) {
      // Simulate form submission
      this.contactSubmitted = true;
      this.contactForm.reset();
      
      // Hide the success message after 5 seconds
      setTimeout(() => {
        this.contactSubmitted = false;
      }, 5000);
    }
  }
}