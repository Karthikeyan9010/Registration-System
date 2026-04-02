package com.example.Course.Registration.System.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.Course.Registration.System.Model.Course;
import com.example.Course.Registration.System.Model.CourseRegistry;
import com.example.Course.Registration.System.Service.CourseService;

@RestController
public class CourseController {
	
	@Autowired
	CourseService courseService;
	
	//available courses
	@GetMapping("/courses")
	public List<Course> availableCourses(){
		return courseService.availableCourses();
		
	}
	
	//enrolledCourses
	@GetMapping("courses/enrolled")
	public List<CourseRegistry> enrolledStudents(){
		return courseService.enrolledStudents();
	}
	
	//Course Registration
	@PostMapping("/courses/register")
	public String enrollCourse(@RequestParam("name")String name,
			                   @RequestParam("emailId")String emailId,
			                   @RequestParam("courseName")String courseName) {
		
		 courseService.enrollCourse(name,emailId,courseName);
		return "Congratulation! "+ name + " Enrollment Successful for " + courseName;
	}

}
