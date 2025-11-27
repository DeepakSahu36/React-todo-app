import { MdOutlineDeleteOutline } from "react-icons/md";
function TodoItem({todoItem,handleDeleteItem}) {
   let {todoName,todoDate} = todoItem
  return (
    
      <div className="row kg-row">
        <div className="col-6">{todoName}</div>
        <div className="col-4">{todoDate}</div>
        <div className="col-2">
          <button type="button" className="btn btn-danger kg-button" onClick={()=>handleDeleteItem(todoName)}>
            <MdOutlineDeleteOutline />
          </button>
        </div>
      </div>

  );
}

export default TodoItem;
