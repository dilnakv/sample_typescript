// 1. Define an enum for task status
enum TaskStatus {
  Pending = "Pending",
  InProgress = "InProgress",
  Completed = "Completed"
}


interface Task {
  id: number;
  title: string;
  description?: string;
  status: TaskStatus;
  dueDate: Date;
}

// 3. Create an array of tasks
const tasks: Task[] = [
  {
    id: 1,
    title: "Login",
    description: "Customer login",
    status: TaskStatus.Completed,
    dueDate: new Date("2025-08-10")
  },
  {
    id: 2,
    title: "Registration",
    description: "Customer registration",
    status: TaskStatus.Completed,
    dueDate: new Date("2025-08-10")
  },
  {
    id: 3,
    title: "Dashboard Design",
    description: "Discuss project updates",
    status: TaskStatus.Pending,
    dueDate: new Date("2025-08-15")
  },
  {
    id: 4,
    title: "Dashboard Api integration",
    status: TaskStatus.Pending,
    dueDate: new Date("2025-08-20")
  },
  {
    id: 4,
    title: "Logout",
    status: TaskStatus.InProgress,
    dueDate: new Date("2025-08-12")
  }
];

// 4. Filter out pending tasks
const pendingTasks = tasks.filter(task => task.status === TaskStatus.Pending);

// 5. Display pending tasks
console.log("Pending Tasks:");
pendingTasks.forEach(task => {
  console.log(`ID: ${task.id}, Title: ${task.title}, Due: ${task.dueDate.toDateString()}`);
});
