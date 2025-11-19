import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";


function App() {
  const todoItems = [
    {
      todoName : "Buy milk",
      todoDate : "12/02/2023"
    },
     {
      todoName : "Go to College",
      todoDate : "14/02/2023"
    }
    

  ]

  return (
    <center className="todo-container">
      <AppName />
      <AddTodo />
      <TodoItems todoItems={todoItems} />
  
    </center>
  );
}

export default App;
