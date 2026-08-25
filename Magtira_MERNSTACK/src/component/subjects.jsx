function Subjects({id, title, instructor, classroom}){
    return(
        <div >
            <p> Subject code: {id}</p>
            <p> Subject title: {title}</p>
            <p> Instructor: {instructor}</p>
            <p> Classroom: {classroom} </p>
        </div>
    )
} 

export default Subjects