import Studentcard from "./component/studentcard.jsx"
import Subjects from "./component/subjects.jsx"
function App(){
  return(
    <div className="color-green">
      <Studentcard
      name = "Xeed Love L. Magtira"
      studentnumber= {202402139}
      course = "Computer Science"
      section = "BSCS 3-6" />

      <br></br>

      <Subjects
        id = {1}
        title = "DCIT26"                                                                              
        instructor = "Sir John Aimiel Pena"
        classroom = "CCL305"
      />

      <br></br>

      <Subjects
        id = {2}
        title = "COSC75"                                                                              
        instructor = "Ma'am Julie"
        classroom = "ITC201"
      />

      <br></br>

      <Subjects
        id = {3}
        title = "MATH3A"                                                                              
        instructor = "Sir"
        classroom = "PL103"
      />


    </div>



  )
}

export default App
