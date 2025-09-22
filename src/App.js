import { Col, Container, Row } from "react-bootstrap";

import member from "./image/member5.24eb182159ea2d58610f.jpg"
function App() {
  const person= [
    {id:"1", name:"حسن", date:"6 مساء",img:{member}},
    {id:"1", name:"احمد", date:"5 مساء",img:{member}},
    {id:"1", name:"محمود", date:"4 مساء",img:{member}},
    {id:"1", name:"زياد", date:"3 مساء",img:{member}},
    {id:"1", name:"حسين", date:"2 مساء",img:{member}}

  ]
  return (
    <div className="font color-body">
    <Container className="py-5"> 
    <Row className="justify-content-center my-2">
    <Col sm="8">
    لديك {person.length} مواعيد اليوم
    </Col>
    </Row>
    <Row className="justify-content-center">
    <Col sm="8">
    <div className="rectangle">
      {person.length ? (person.map((item) => {
return(<>
  <div className="d-flex py-2 mx-3 my-2 border-bottom">
      <img className="img-avtar " src= {member} alt="" />
      <div className="px-2">
        <p className="d-inline fs-4">{item.name}</p>
        <p className=" fs-6">{item.date}</p>
      </div>
      </div>
      </>
)
      })) : null } 
    

      
    </div>
    </Col>
    </Row>
    
    <Row className="justify-content-center my-2">
    <Col sm="8" >
    <div className="d-flex  justify-content-between">  
      <button className="btn-style py-2">امسح الكل</button>
      <button className="btn-style py-2">عرض البينات</button>
      </div>
  
    </Col>
    </Row>
    </Container>

    </div>
  );
}

export default App;
