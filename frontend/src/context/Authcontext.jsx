import React from 'react'
import { createContext } from 'react';


export const authDataContext = createContext();

function Authcontext({children}) {
  
  let serverURL = "http://localhost:8000";

  let value = {
    serverURL
  };

  return (

    <div>
      <authDataContext.Provider value={value}>
        {children}
      </authDataContext.Provider>
    </div>
  )
}

export default Authcontext
