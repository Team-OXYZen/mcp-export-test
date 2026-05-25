package com.protopilot.app.controller;

import com.protopilot.app.model.Course;
import com.protopilot.app.model.Schedule;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private final List<Course> courses = new ArrayList<>();
    private final AtomicLong counter = new AtomicLong();

    public CourseController() {
        courses.add(new Course(counter.incrementAndGet(), "Advanced Web Development", "Room 404", new Schedule("Monday", "10:00", "12:00")));
        courses.add(new Course(counter.incrementAndGet(), "Introduction to Machine Learning", "Room 303", new Schedule("Tuesday", "14:00", "16:00")));
        courses.add(new Course(counter.incrementAndGet(), "Data Structures and Algorithms", "Room 501", new Schedule("Wednesday", "09:00", "11:00")));
        courses.add(new Course(counter.incrementAndGet(), "Database Systems", "Room 210", new Schedule("Thursday", "13:00", "15:00")));
        courses.add(new Course(counter.incrementAndGet(), "Software Engineering Principles", "Room 101", new Schedule("Friday", "11:00", "13:00")));
    }

    @GetMapping
    public List<Course> getCourses() {
        return courses;
    }

    @PostMapping
    public Course addCourse(@RequestBody Course course) {
        course.setId(counter.incrementAndGet());
        courses.add(course);
        return course;
    }

    @PutMapping("/{id}")
    public Course updateCourse(@PathVariable long id, @RequestBody Course updatedCourse) {
        for (int i = 0; i < courses.size(); i++) {
            if (courses.get(i).getId() == id) {
                courses.set(i, updatedCourse);
                return updatedCourse;
            }
        }
        return null;
    }

    @DeleteMapping("/{id}")
    public void deleteCourse(@PathVariable long id) {
        courses.removeIf(course -> course.getId() == id);
    }
}
