import React, { useState } from 'react'

function Statemanagement() {

const [statevalue,statefunc]=useState("kumar");

const updatestatefunc = (a)=>{

        statefunc(a.target.value);
}

  return (
    <div>
        
        <input  value={statevalue} onInput={updatestatefunc}/>

    </div>
  )
}

export default Statemanagement