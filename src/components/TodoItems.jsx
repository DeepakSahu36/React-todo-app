import TodoItem from "./TodoItem";
import styles from "./TodoItems.module.css";
import { TodoItemsContext } from "../store/todoItems-store";
import { useContext } from "react";
function TodoItems() {
 const {todoItems} = useContext(TodoItemsContext)

  return (
    <div className={styles.itemsContainer}>
      {todoItems.map((item) => (
        <TodoItem
          key={item.todoName}
          todoItem={item}
 
        />
      ))}
    </div>
  );
}

export default TodoItems;
