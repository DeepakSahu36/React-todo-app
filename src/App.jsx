import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
import { useState } from "react";
import ErrorMsg from "./components/ErrorMsg";

function App() {
  const [todoItems, setTodoItems] = useState([]);

  const onNewItem = function (itemName, itemDate) {
   setTodoItems((curentTodoItems) => [
      ...curentTodoItems,
      {
        todoName: itemName,
        todoDate: itemDate,
      },
    ]);
  };

  const handleDeleteItem = function (deleteItemName) {
    
    setTodoItems((currentList)=>currentList.filter(
      (item) => item.todoName !== deleteItemName
    ))
  };

  return (
    <center className="todo-container">
      <AppName />
      <AddTodo handleNewItem={onNewItem} />
      <ErrorMsg todoItems={todoItems} />
      <TodoItems todoItems={todoItems} handleDeleteItem={handleDeleteItem} />
    </center>
  );
}

export default App;
