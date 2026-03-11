const employees = [
    {
        id: 1,
        email: "employee1@gmail.com",
        password: "123",
        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Create Login Page",
                taskDescription: "Design and implement login UI in React",
                taskDate: "2026-03-05",
                category: "Development"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Fix Navbar Bug",
                taskDescription: "Resolve responsive issue in navbar",
                taskDate: "2026-03-04",
                category: "Bug Fix"
            },
            {
                active: false,
                newTask: false,
                completed: false,
                failed: true,
                taskTitle: "API Integration",
                taskDescription: "Connect frontend with login API",
                taskDate: "2026-03-03",
                category: "Backend"
            }
        ]
    },
    {
        id: 2,
        email: "employee2@gmail.com",
        password: "123",
        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Dashboard UI",
                taskDescription: "Create dashboard layout using Tailwind",
                taskDate: "2026-03-05",
                category: "UI Design"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Card Component",
                taskDescription: "Build reusable card component",
                taskDate: "2026-03-04",
                category: "Component"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Theme Switcher",
                taskDescription: "Add dark/light mode toggle",
                taskDate: "2026-03-06",
                category: "Feature"
            },
            {
                active: false,
                newTask: false,
                completed: false,
                failed: true,
                taskTitle: "Form Validation",
                taskDescription: "Implement validation using React hooks",
                taskDate: "2026-03-02",
                category: "Validation"
            }
        ]
    },
    {
        id: 3,
        email: "employee3@gmail.com",
        password: "123",
        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Profile Page",
                taskDescription: "Create employee profile page",
                taskDate: "2026-03-05",
                category: "Development"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Update README",
                taskDescription: "Add project documentation",
                taskDate: "2026-03-03",
                category: "Documentation"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Sidebar Navigation",
                taskDescription: "Implement sidebar menu",
                taskDate: "2026-03-06",
                category: "UI"
            }
        ]
    },
    {
        id: 4,
        email: "employee4@gmail.com",
        password: "123",
        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Task Manager",
                taskDescription: "Build task list component",
                taskDate: "2026-03-05",
                category: "Feature"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Button Component",
                taskDescription: "Create reusable button UI",
                taskDate: "2026-03-02",
                category: "Component"
            },
            {
                active: false,
                newTask: false,
                completed: false,
                failed: true,
                taskTitle: "Search Function",
                taskDescription: "Implement task search functionality",
                taskDate: "2026-03-04",
                category: "Feature"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Pagination",
                taskDescription: "Add pagination to task list",
                taskDate: "2026-03-06",
                category: "Feature"
            }
        ]
    },
    {
        id: 5,
        email: "employee5@gmail.com",
        password: "123",
        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Notification System",
                taskDescription: "Add task notification alerts",
                taskDate: "2026-03-05",
                category: "Feature"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Footer Design",
                taskDescription: "Create footer section",
                taskDate: "2026-03-03",
                category: "UI"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Loader Animation",
                taskDescription: "Add loading spinner component",
                taskDate: "2026-03-06",
                category: "UI"
            }
        ]
    }
]

const admin = [
    {
        id: 1,
        email: "admin@gmail.com",
        password: "123"
    }
]


export const setLocalStorage = () => {
    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))

}

export const getLocalStorage = () => {
    //   const data =   localStorage.getItem('employees')
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))
    console.log(employees, admin)

    //   console.log(data)
    //   console.log(JSON.parse(data))
}