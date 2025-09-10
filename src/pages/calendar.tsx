import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import {ComboboxDemo} from "@/components/ui/combobox"
import MyCalendar from "@/components/calendar-view"
interface Todo {
  id: number
  text: string
  completed: boolean
  createdAt: Date
  dueDate?: Date
  description?: string
  priority: "low" | "medium" | "high"
  category: string
  imgUrl?: string
  tags: string[]
}



export default function Dashboard() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Finish project report" ,completed: false,imgUrl:"https://res.cloudinary.com/dbjroxnkb/image/upload/v1751217677/samples/coffee.jpg", description:"abcajdkjahdsjasdhajshdlkasjdlkjsdlkfjlskjflksdfjabcajdkjahdsjasdhajshdlkasjdlkjsdlkfjlskjflksdfjabcajdkjahdsjasdhajshdlkasjdlkjsdlkfjlskjflksdfjabcajdkjahdsjasdhajshdlkasjdlkjsdlkfjlskjflksdfj", createdAt: new Date(), dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), priority: "high", category: "Work", tags: ["work", "urgent"] },
    { id: 2, text: "Grocery shopping", completed: true,imgUrl:"https://res.cloudinary.com/dbjroxnkb/image/upload/v1751217677/samples/coffee.jpg",description:"sdhfkjshdkfjdhskdjfhkjsdf" ,createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), priority: "medium", category: "Personal", tags: ["personal"] },
    { id: 3, text: "Book flight tickets", completed: false,imgUrl:"https://res.cloudinary.com/dbjroxnkb/image/upload/v1751217677/samples/coffee.jpg",description:"sdhfkjshdkfjdhskdjfhkjsdf" , createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), priority: "low", category: "Travel", tags: ["travel"] },
    { id: 4, text: "Call the bank", completed: false,imgUrl:"https://res.cloudinary.com/dbjroxnkb/image/upload/v1751217677/samples/coffee.jpg",description:"sdhfkjshdkfjdhskdjfhkjsdf" , createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), priority: "high", category: "Finance", tags: ["finance", "urgent"] },
    { id: 5, text: "Schedule dentist appointment", completed: true,imgUrl:"https://res.cloudinary.com/dbjroxnkb/image/upload/v1751217677/samples/coffee.jpg",description:"sdhfkjshdkfjdhskdjfhkjsdf" , createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000), priority: "medium", category: "Health", tags: ["health"] },
    { id: 6, text: "Prepare presentation slides", completed: false,imgUrl:"https://res.cloudinary.com/dbjroxnkb/image/upload/v1751217677/samples/coffee.jpg",description:"sdhfkjshdkfjdhskdjfhkjsdf" , createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), priority: "high", category: "Work", tags: ["work"] },
    { id: 7, text: "Renew car insurance", completed: false,imgUrl:"https://res.cloudinary.com/dbjroxnkb/image/upload/v1751217677/samples/coffee.jpg",description:"sdhfkjshdkfjdhskdjfhkjsdf" , createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000), dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), priority: "medium", category: "Finance", tags: ["finance"] },
    { id: 8, text: "Plan weekend getaway", completed: false,imgUrl:"https://res.cloudinary.com/dbjroxnkb/image/upload/v1751217677/samples/coffee.jpg",description:"sdhfkjshdkfjdhskdjfhkjsdf" , createdAt: new Date(), priority: "low", category: "Personal", tags: ["personal", "travel"] },
  ])
  const [searchQuery, setSearchQuery] = useState("")


  // Get recent tasks (last 7 days, not completed)
  const [date, setDate] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setDate(new Date()), 60000);
    return () => clearInterval(timer);
  }, [date]);
  const stats = {
    total: todos.length,
    completed: todos.filter((t) => t.completed).length,
    pending: todos.filter((t) => !t.completed).length,
    overdue: todos.filter((t) => t.dueDate && t.dueDate < new Date() && !t.completed).length,
    highPriority: todos.filter((t) => t.priority === "high" && !t.completed).length,
  }



  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex">
      <Sidebar stats={stats} activeView="dashboard" onViewChange={(e) => {console.log(e)}} />

      <div className="flex-1 flex flex-col">
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} onAddTask={() => {}} />

        <main className="flex-1 pt-6 pb-8 pl-14 pr-6 lg:pl-20 lg:pr-16 overflow-y-auto">
          {/* Dashboard Header */}
          <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h1>
              <p className="text-slate-600">Overview of your recent and completed tasks</p> 
            </div>
            <div>
              <ComboboxDemo />
            </div>
          </div>

          {/* Stats Overview */}

          {/* Main Dashboard Content */}
          <MyCalendar></MyCalendar>
        </main>
      </div>
    </div>
  )
}
