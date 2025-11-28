import { useContext } from "react"
import { TodoItemsContext } from "../store/todoItems-store"

function ErrorMsg(){

const {todoItems} = useContext(TodoItemsContext)

return <>{todoItems.length === 0 && <h2>No items here</h2>}
</>
}

export default ErrorMsg