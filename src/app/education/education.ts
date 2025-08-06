import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './education.html',
  styleUrls: ['./education.css']
})
export class EducationComponent implements OnInit {
  @Output() edudetails = new EventEmitter<FormGroup>();
  educationForm!: FormGroup;

  uGDegreeCourses: string[] = ['BA', 'BSc', 'BBA', 'BFA', 'B.Com', 'B.Ed', 'B.Tech', 'B.Arch', 'LLB'];
  pgDegreeCourses: string[] = ['MBA', 'M.Tech', 'PhD', 'M.Eng', 'M.S.E', 'M.Sc'];
  passedYear: number[] = [];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // Generate years from 2008 to current year
    const currentYear = new Date().getFullYear();
    for (let year = 2008; year <= currentYear; year++) {
      this.passedYear.push(year);
    }

    // Initialize the form
    this.educationForm = this.fb.group({
      education: this.fb.array([])
    });

    // Add 4 rows (10th, 12th, UG, PG)
    this.addEducationRow(); // 10th
    this.addEducationRow(); // 12th/Diploma
    this.addEducationRow(); // UG
    this.addEducationRow(); // PG

    // Patch static values for 10th and 12th
    this.educationArray.at(0).patchValue({ degree: '10th' });
    this.educationArray.at(1).patchValue({ degree: '12th/Diploma' });

    // Optional: disable them to prevent user edits
    this.educationArray.at(0).get('degree')?.disable();
    this.educationArray.at(1).get('degree')?.disable();

    // Emit the form group to parent
    this.edudetails.emit(this.educationForm);
  }

  createEducationRow(): FormGroup {
    return this.fb.group({
      degree: ['', Validators.required],
      year: ['', Validators.required],
      institute: ['', Validators.required],
      percentage: ['', Validators.required]
    });
  }

  addEducationRow(): void {
    this.educationArray.push(this.createEducationRow());
  }

  get educationArray(): FormArray {
    return this.educationForm.get('education') as FormArray;
  }
}
