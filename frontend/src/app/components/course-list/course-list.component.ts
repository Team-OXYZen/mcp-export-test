
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';
import { CourseFormComponent } from '../course-form/course-form.component';
import { BehaviorSubject, Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, CourseFormComponent],
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.scss']
})
export class CourseListComponent implements OnInit {
  private coursesSubject = new BehaviorSubject<Course[]>([]);
  courses$: Observable<Course[]> = this.coursesSubject.asObservable();

  showForm = false;
  selectedCourse: Course | null = null;
  isLoading = true;

  constructor(private courseService: CourseService) { }

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.isLoading = true;
    this.courseService.getCourses()
      .pipe(finalize(() => this.isLoading = false))
      .subscribe(courses => {
        this.coursesSubject.next(courses);
      });
  }

  handleSave(course: Omit<Course, 'id'>): void {
    this.courseService.addCourse(course).subscribe(newCourse => {
      const currentCourses = this.coursesSubject.getValue();
      this.coursesSubject.next([...currentCourses, newCourse]);
      this.showForm = false;
    });
  }

  handleUpdate(course: Course): void {
    this.courseService.updateCourse(course).subscribe(updatedCourse => {
      const currentCourses = this.coursesSubject.getValue();
      const updatedCourses = currentCourses.map(c => c.id === updatedCourse.id ? updatedCourse : c);
      this.coursesSubject.next(updatedCourses);
      this.showForm = false;
      this.selectedCourse = null;
    });
  }

  handleCancel(): void {
    this.showForm = false;
    this.selectedCourse = null;
  }

  deleteCourse(id: number, event: MouseEvent): void {
    event.stopPropagation();
    this.courseService.deleteCourse(id).subscribe(() => {
      const currentCourses = this.coursesSubject.getValue();
      this.coursesSubject.next(currentCourses.filter(c => c.id !== id));
    });
  }

  onEdit(course: Course, event: MouseEvent): void {
    event.stopPropagation();
    this.selectedCourse = course;
    this.showForm = true;
  }

  onAdd(): void {
    this.selectedCourse = null;
    this.showForm = true;
  }
}
