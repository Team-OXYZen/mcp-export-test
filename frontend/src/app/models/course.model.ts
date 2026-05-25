
export interface Course {
  id: number;
  course_name: string;
  location: string;
  schedule: {
    day_of_week: string;
    start_time: string;
    end_time: string;
  };
}
