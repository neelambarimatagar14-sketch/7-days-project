import React from 'react'
import {useState} from 'react'

const App = () => {
    const[isLoggedln,setlsLoggeln,]=useState(false);
  
  return (
    <div className="main-class" >
    <h1>{isLoggedln?'Login': 'Logout'}</h1>
    <button onClick={()=>setlsLoggeln(!isLoggedln)}>
      Google</button>
    </div>
  );
}

export default App