import React,{Fragment, useState} from 'react'

function Contact() {
const mycolor = "red";
let name="ravi singh";
const user={name:"rohit",age:40,phone:"5454548545"};
const emp=[{name:"mohan",age:50},{name:"kumar",age:60,phone:"5454545450"}]

const [a , b]=useState("999999")

const xyz = ()=>{
    b("88888");
}

  return (
    <Fragment>
        <div>Contact name of student: {name}</div>  
        <p>this is my users {user.name}</p>
        <h1 style={{backgroundColor:mycolor}}>heading one</h1>
        <h1 className='abc'>this is value {a}</h1>
        <input type='button' value="change" onClick={xyz}/>
    </Fragment>
  )
}

export default Contact