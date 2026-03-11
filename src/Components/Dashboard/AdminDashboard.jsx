import React from 'react'
import Header from '../../Others/Header'
import CreateTask from '../../Others/CreateTask'
import AllTask from '../../Others/AllTask'

const AdminDashboard = () => {
    return (
        <div className='min-h-screen w-full bg-[#0f0f0f] text-white p-10'>
            <Header />
    <CreateTask></CreateTask>
    <AllTask></AllTask>
            
        </div>
    )
}

export default AdminDashboard