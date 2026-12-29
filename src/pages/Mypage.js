import React, { Fragment } from 'react'
import { Button,Card } from 'react-bootstrap'
import xyz from "../myphotos/MjEnvk.jpg";
import { FaSearch } from "react-icons/fa";
import { FcHome } from "react-icons/fc";
const myimg="https://m.media-amazon.com/images/I/81UzLaTeYXL._AC_UF1000,1000_QL80_.jpg";



function Mypage() {
  return (
    <Fragment>
    <div className='container'>
        <div className='row'>
                <div className='col'>
                    <button className='btn btn-success'>submit button</button>
                </div>
             </div>
    </div>
    <h1>react bootstrap</h1>
    <div>
      <Button variant='success'>submit button</Button>
       <Card >
      <Card.Img variant="top" src={xyz} />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>

    </div>
<img src={xyz} width="300" alt='photo'/>
<div className='c-text'> this is my text <FcHome/>
  <h1>this is</h1>
  <FaSearch/>
  
</div>

    </Fragment>

  )
}

export default Mypage