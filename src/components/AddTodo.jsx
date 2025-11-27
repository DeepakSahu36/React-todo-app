import { useState } from "react";
import styles from "./AddTodo.module.css";
import { MdAddHome } from "react-icons/md";

function AddTodo({ handleNewItem }) {
  /*
  
  const [newTodoName, setNewTodoName] = useState("");
  const [newTodoDate, setNewTodoDate] = useState("");

  */

  /*

  const handleNameChange = function (event) {

    setNewTodoName(event.target.value);
  };

  const handleDateChange = function (event) {
     setNewTodoDate(event.target.value)
  };

  */

  const handleSubmit = function (event) {
    event.preventDefault();

    if ((event.target[0].value && event.target[1].value) === "") {
      alert("plz fill the field");
      return;
    } else {
      let newName = event.target[0].value;
      let newDate = event.target[1].value;
      handleNewItem(newName, newDate);
      event.target[0].value = "";
      event.target[1].value = "";
    }

    /*
    

     if((newTodoName && newTodoDate) === '' )
    {
      alert("plz fill the field")
      return
    }

    
      handleNewItem(newTodoName, newTodoDate);
    setNewTodoName('')
    setNewTodoDate('')

    */
  };
  /*
  const handleAddButton = function () {
    if((newTodoName && newTodoDate) === '' )
    {
      alert("plz fill the field")
      return
    }
    handleNewItem(newTodoName, newTodoDate);
    setNewTodoName('')
    setNewTodoDate('')
  };

  */
  return (
    <form className="row kg-row" onSubmit={handleSubmit}>
      <div className="col-6">
        <input
          type="text"
          className={styles.inputField}
          // value={newTodoName}
          // onChange={handleNameChange}
          placeholder="Enter todo here"
        />
      </div>
      <div className="col-4">
        <input
          type="date"
          // value={newTodoDate}
          className={styles.inputField}
          // onChange={handleDateChange}
        />
      </div>
      <div className="col-2">
        <button
          type="submit"
          className="btn btn-success kg-button"
          //onClick={handleAddButton}
        >
          <MdAddHome />
        </button>
      </div>
    </form>
  );
}

export default AddTodo;
