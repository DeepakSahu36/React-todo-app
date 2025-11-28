import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
import ErrorMsg from "./components/ErrorMsg";
import TodoItemsContextProvider from "./store/todoItems-store";

function App() {
  return (
    <TodoItemsContextProvider>
      <center className="todo-container">
        <AppName />
        <AddTodo />
        <ErrorMsg />
        <TodoItems />
      </center>
    </TodoItemsContextProvider>
  );
}

export default App;
