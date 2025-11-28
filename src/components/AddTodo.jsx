import styles from "./AddTodo.module.css";
import { useRef } from "react";
import { MdAddHome } from "react-icons/md";

function AddTodo({ handleNewItem }) {
  let todoNameElement = useRef(null);
  let todoDateElement = useRef(null);


  const handleAdd = (event) => {
    event.preventDefault();
 

    const name = todoNameElement.current.value;
    const date = todoDateElement.current.value;

    if (name === "" || date === "") {
      alert("Please enter all fields!");
      return;
    }

    handleNewItem(name, date);

    // // Reset fields
    todoNameElement.current.value = "";
    todoDateElement.current.value = "";
  };



  return (
    <form className="row kg-row" onSubmit={handleAdd}>
      <div className="col-6">
        <input
          type="text"
          ref={todoNameElement}
          className={styles.inputField}
          placeholder="Enter todo here"

        />
      </div>
      <div className="col-4">
        <input
          type="date"
          ref={todoDateElement}
          className={styles.inputField}
        />
      </div>
      <div className="col-2">
        <button type="submit" className="btn btn-success kg-button">
          <MdAddHome />
        </button>
      </div>
    </form>
  );
}

export default AddTodo;
