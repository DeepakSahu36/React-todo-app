import TodoItem from "./TodoItem";
import styles from "./TodoItems.module.css";
function TodoItems({ todoItems, handleDeleteItem }) {
  return (
    <div className={styles.itemsContainer}>
      {todoItems.map((item) => (
        <TodoItem
          key={item.todoName}
          todoItem={item}
          handleDeleteItem={handleDeleteItem}
        />
      ))}
    </div>
  );
}

export default TodoItems;
