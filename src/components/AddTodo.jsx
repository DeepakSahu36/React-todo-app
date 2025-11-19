
import styles from "./AddTodo.module.css"

function AddTodo(){
  return ( 
  <div class="row kg-row">
        <div class="col-6">
          <input type="text"className={styles.inputField} placeholder="Enter todo here" />
        </div>
        <div class="col-4">
          <input type="date" className={styles.inputField} />
        </div>
        <div class="col-2">
          <button type="button" className="btn btn-success kg-button">
            Add
          </button>
        </div>
      </div>)
}

export default AddTodo