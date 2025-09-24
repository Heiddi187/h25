import { useState, type ReactNode } from 'react';
import './App.css'

type Todo = {
  text: string;
  id: string;
}

type TodoItemProps = {
  todo: Todo;
}

type TodoListProps = {
  children: ReactNode
}

function TodoList(props: TodoListProps) {
  return (
    <ul>
      {props.children}
    </ul>
  )
}

let nextId = 3;

function TodoItem(props: TodoItemProps) {
  return <li>
    <Card>
      {props.todo.text}
    </Card>
    </li>
}

// venja sig á að nota export function app og breyta í main-inu (slaufusviga)
/*
export function App() {
  return (
    <>
    <title>Todo list</title>
    <TodoList>
      <TodoItem todo="Þrífa ísskápinn"/>
      <TodoItem todo="Þvo þvott"/>
    </TodoList>
    </>
  )
}
*/
export function App() {
  const [newTodo, setNewTodo] = useState<string>("")

  const [todos, setTodos] = useState<Todo[]>([
    {
      id: "1", text: "Þrífa ísskápinn"},
    {
      id: "2", text: "Þvo þvott"}
  ])

  return (
    <>
                                <title>Todo list</title>
    <form onSubmit={event => {
      event.preventDefault()
      setTodos(old => {
          return [...old, {
            id: `${nextId}`,
            text: newTodo
          }]
        })
        setNewTodo("")
        nextId++;
    }}>
      <label htmlFor="newTodo">Todo</label>
      <input id='newTodo' type="text" value={newTodo} onChange={event => {
        setNewTodo(event.target.value);
      }}/>
      <button type="submit">Add</button>
    </form>                            
    <TodoList>
      {todos.map((todo) => {
        return <TodoItem key={todo.id} todo={todo} />
      })}
    </TodoList>
    </>
  )
}

type CardProps = {
  children: ReactNode
}

function Card(props: CardProps) {
  return (
    <div style={{border: '1px solid black', padding: 10}}>
      {props.children}
    </div>
  )
}