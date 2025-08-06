import { Component, Input } from '@angular/core';
import { AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-error',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-error.html',
  styleUrls: ['./form-error.css']
})
export class FormErrorComponent {
  @Input() control!: AbstractControl | null;
}
