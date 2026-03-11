import React, { useContext, useEffect } from 'react'
import Login from './Components/Auth/Login'
import EmployeeDashboard from './Components/Dashboard/EmployeeDashboard'
import AdminDashboard from './Components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './Utils/LocalStorage'
import { useState } from 'react'
import { AuthContext } from './Context/AuthProvider'

function App() {

  // useEffect(()=>{
  //   // setLocalStorage()

  //   getLocalStorage()
  // },)

  const [user, setuser] = useState(null)

  const handleLogin = (email, password) => {
    if (email == 'admin@me.com' && password == '123') {
      setuser('admin')
      console.log(user)
    }
    else if (email == 'user@me.com' && password == '123') {
      setuser('employee')
      console.log(user)
    }
    else {
      alert("Invalid Credential")
    }
  }

  const data = useContext(AuthContext)

  console.log(data)


  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user == 'admin' ? <AdminDashboard /> : <EmployeeDashboard />}
      {/* <Login></Login> */}
      {/* <EmployeeDashboard></EmployeeDashboard> */}
      <AdminDashboard></AdminDashboard>
    </>
  )
}

export default App
