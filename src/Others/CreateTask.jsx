import React from 'react'

const CreateTask = () => {
    return (
        <div className='mt-8 bg-[#1c1c1c] p-8 rounded-xl shadow-lg'>
            <h2 className='text-2xl font-semibold mb-6'>Create New Task</h2>

            <form className='flex flex-wrap gap-8'>

                {/* Left Section */}
                <div className='w-full md:w-[48%] space-y-5'>

                    <div>
                        <label className='block mb-2 text-sm text-gray-400'>Task Title</label>
                        <input
                            type="text"
                            placeholder='Make a UI Design'
                            className='w-full p-3 rounded-lg bg-[#2a2a2a] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500'
                        />
                    </div>

                    <div>
                        <label className='block mb-2 text-sm text-gray-400'>Date</label>
                        <input
                            type="date"
                            className='w-full p-3 rounded-lg bg-[#2a2a2a] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500'
                        />
                    </div>

                    <div>
                        <label className='block mb-2 text-sm text-gray-400'>Assign To</label>
                        <input
                            type="text"
                            placeholder='Employee Name'
                            className='w-full p-3 rounded-lg bg-[#2a2a2a] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500'
                        />
                    </div>

                    <div>
                        <label className='block mb-2 text-sm text-gray-400'>Category</label>
                        <input
                            type="text"
                            placeholder='Design, Dev, etc'
                            className='w-full p-3 rounded-lg bg-[#2a2a2a] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500'
                        />
                    </div>
                </div>

                {/* Right Section */}
                <div className='w-full md:w-[48%] space-y-5'>

                    <div>
                        <label className='block mb-2 text-sm text-gray-400'>Description</label>
                        <textarea
                            rows="10"
                            placeholder='Write task description here...'
                            className='w-full p-3 rounded-lg bg-[#2a2a2a] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none'
                        ></textarea>
                    </div>

                    <button
                        type='submit'
                        className='w-full bg-blue-600 hover:bg-blue-700 transition duration-200 p-3 rounded-lg font-semibold'
                    >
                        Create Task
                    </button>

                </div>

            </form>
        </div>
    )
}

export default CreateTask
