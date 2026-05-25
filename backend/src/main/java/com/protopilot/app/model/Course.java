package com.protopilot.app.model;

public class Course {
    private long id;
    private String course_name;
    private String location;
    private Schedule schedule;

    public Course() {
    }

    public Course(long id, String course_name, String location, Schedule schedule) {
        this.id = id;
        this.course_name = course_name;
        this.location = location;
        this.schedule = schedule;
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getCourse_name() {
        return course_name;
    }

    public void setCourse_name(String course_name) {
        this.course_name = course_name;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public Schedule getSchedule() {
        return schedule;
    }

    public void setSchedule(Schedule schedule) {
        this.schedule = schedule;
    }
}
