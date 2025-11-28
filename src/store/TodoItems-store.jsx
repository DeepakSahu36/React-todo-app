
import { createContext } from "react";
import {useReducer} from "react";


export const TodoItemsContext = createContext({
  todoItems : [],
  handleNewItem : ()=>{},
  handleDeleteItem : ()=>{}
});



const todoItemsReducer = function(currTodoItems,action){
  let newTodoItems = currTodoItems
  if(action.type === "ADD_ITEM"){
     newTodoItems = [...currTodoItems,action.payload]
  }else if(action.type === "DELETE_ITEM"){
       newTodoItems = currTodoItems.filter((item) => item.todoName !== action.payload.todoName)
  }

return newTodoItems;
}


function TodoItemsContextProvider({children}){
    const [todoItems, dispatchtodoItems] = useReducer(todoItemsReducer,[]);

  const handleNewItem = function (itemName, itemDate) {
 

    const newItemAction = {
      type : "ADD_ITEM",
      payload : {
        todoName : itemName,
        todoDate : itemDate
      }
    }

  dispatchtodoItems(newItemAction)

  };

  const handleDeleteItem = function (deleteItemName) {
    let  deleteItemAction = {
      type : "DELETE_ITEM",
      payload : {
        todoName : deleteItemName
      }
    }

    dispatchtodoItems(deleteItemAction)

  };

  return (
        <TodoItemsContext.Provider
      value={{
        todoItems: todoItems,
        handleNewItem: handleNewItem,
        handleDeleteItem: handleDeleteItem,
      }}
    >
      {children}
    </TodoItemsContext.Provider>
  )

}

export default TodoItemsContextProvider