
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './course-form.component.html',
  styleUrls: ['./course-form.component.scss']
})
export class CourseFormComponent implements OnChanges {
  @Input() course: Course | null = null;
  @Output() save = new EventEmitter<Omit<Course, 'id'>>();
  @Output() update = new EventEmitter<Course>();
  @Output() cancel = new EventEmitter<void>();

  courseForm: FormGroup;
  isEditMode = false;

  daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  constructor(private fb: FormBuilder) {
    this.courseForm = this.fb.group({
      course_name: ['', Validators.required],
      location: ['', Validators.required],
      schedule: this.fb.group({
        day_of_week: ['Monday', Validators.required],
        start_time: ['', Validators.required],
        end_time: ['', Validators.required]
      })
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['course'] && this.course) {
      this.isEditMode = true;
      this.courseForm.patchValue(this.course);
    } else {
      this.isEditMode = false;
      this.courseForm.reset({ schedule: { day_of_week: 'Monday' } });
    }
  }

  onSubmit(): void {
    if (this.courseForm.valid) {
      if (this.isEditMode && this.course) {
        this.update.emit({ ...this.course, ...this.courseForm.value });
      } else {
        this.save.emit(this.courseForm.value);
      }
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
