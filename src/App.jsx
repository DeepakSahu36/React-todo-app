import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
import { useState } from "react";
import ErrorMsg from "./components/ErrorMsg";

function App() {
  const [todoItems,setTodoItems] = useState([])

  const onNewItem = function(itemName,itemDate){


   let newTodoItems = [...todoItems,{
    todoName : itemName,
    todoDate :itemDate
   }]

setTodoItems(newTodoItems)

  }

  const handleDeleteItem = function(deleteItemName){
    let updateList = todoItems.filter((item)=> item.todoName !== deleteItemName)
    setTodoItems(updateList)
  }

  return (
    <center className="todo-container">
      <AppName />
      <AddTodo handleNewItem={onNewItem} />
      <ErrorMsg todoItems={todoItems}/>
      <TodoItems todoItems={todoItems} handleDeleteItem={handleDeleteItem} />
  
    </center>
  );
}

export default App;
