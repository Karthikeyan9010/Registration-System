function showCourses(){
	fetch("http://localhost:8080/courses")// GET Requested by fetch
	.then((response) => response.json()) //-->its convert our data into json forment
	.then((courses) => { //--> Array of json or json object
		 const dataTable =document.getElementById("coursetable")
		 
		 courses.forEach(course =>{ //json data ->forEach loop doing sets row in table/*if its a variable we should give '$' symbal*/
			var row = `<tr>
			<td>${course.courseId}</td>  
			<td>${course.courseName}</td>
			<td>${course.trainer}</td>
			<td>${course.durationInWeeks}</td>
			
			</tr>`
			
			dataTable.innerHTML += row; //+= means do append
			
		 });
	}); 
	
}

function showEnrolledStudents(){
	fetch("http://localhost:8080/courses/enrolled")// GET Requested by fetch
		.then((response) => response.json()) //-->its convert our data into json forment,http response into json object
		.then((students) => { //--> Array of json or json object
			 const dataTable =document.getElementById("enrolledTable")
			 
			 students.forEach(student =>{ //json data ->forEach loop doing sets row in table/*if its a variable we should give '$' symbal*/
				var row = `<tr>
				<td>${student.name}</td>  
				<td>${student.emailId}</td>
				<td>${student.courseName}</td>
				
				</tr>`
				
				dataTable.innerHTML += row; //+= means do append
				
			 });
		}); 
	
}