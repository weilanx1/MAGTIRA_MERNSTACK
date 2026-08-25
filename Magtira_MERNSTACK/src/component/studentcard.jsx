function StudentCard({name, studentnumber, course, section}){
    return(
        <div >
            <p> Name: {name}</p>
            <p> Student Number: {studentnumber}</p>
            <p> Course: {course}</p>
            <p> Section: {section}</p>

        </div>
    )
} 

export default StudentCard