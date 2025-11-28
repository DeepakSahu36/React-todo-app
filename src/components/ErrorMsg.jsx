function ErrorMsg({todoItems}){

return <>
<h2>{todoItems.length === 0 && <h2>No items here</h2>}</h2>
</>
}

export default ErrorMsg