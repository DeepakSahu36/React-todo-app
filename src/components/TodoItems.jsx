 import TodoItem from "./TodoItem"
 import styles from "./TodoItems.module.css"
function TodoItems({todoItems}){
  return(
      <div className={styles.itemsContainer}>
        {todoItems.map((item)=><TodoItem key={item.todoName} todoItem={item}/>)} 
      </div>
  )
}

export default TodoItems