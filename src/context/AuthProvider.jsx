import React, { createContext, useState, useEffect } from 'react'
import { getLocalStorage, setLocalStorage } from '../Utils/LocalStorage'

export const AuthContext = createContext()

const AuthProvider = ({children}) => {


  const [userdata, setuserdata] = useState(null)
  useEffect(() => {
    setLocalStorage()
    const {employees} = getLocalStorage()
    setuserdata(employees)
  }, [])
  

  return (
    <div>
     <AuthContext.Provider value={[userdata, setuserdata]}>
       {children}
     </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider