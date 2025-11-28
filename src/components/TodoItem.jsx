import { useContext } from "react";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { TodoItemsContext } from "../store/todoItems-store";
function TodoItem({ todoItem }) {
  const { handleDeleteItem } = useContext(TodoItemsContext);
  let { todoName, todoDate } = todoItem;
  return (
    <div className="row kg-row">
      <div className="col-6">{todoName}</div>
      <div className="col-4">{todoDate}</div>
      <div className="col-2">
        <button
          type="button"
          className="btn btn-danger kg-button"
          onClick={() => handleDeleteItem(todoName)}
        >
          <MdOutlineDeleteOutline />
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
