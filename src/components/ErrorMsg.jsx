function ErrorMsg({todoItems}){

return <>
{todoItems.length === 0 && <h2>No items here</h2>}
</>
}

export default ErrorMsg