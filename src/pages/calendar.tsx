import { Calendar, momentLocalizer } from 'react-big-calendar'
import moment from 'moment'
import { useState } from 'react'
const localizer = momentLocalizer(moment)

// Example events array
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

export default function MyCalendar(){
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
    const myEventsList = todos.map(todo => ({
        title: todo.text,
        start: todo.createdAt,
        end: todo.dueDate || todo.createdAt,
        allDay: true,
    }))
    return(
        <div>
            <Calendar
            localizer={localizer}
            events={myEventsList}
            startAccessor="start"
            endAccessor="end"
            style={{ height: 500 }}
            />
        </div>
)
}