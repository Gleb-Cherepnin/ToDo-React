import TodoItem from "./TodoItem";

const TodoList = (props) => {

  const{
    tasks = [],
  } = props

  const hasTask = true;

  if(!hasTask){
    return <div className="todo__empty-message"></div>
  }

  return(
    <ul className="todo__list">
      {tasks.map((tasks) => (
        <TodoItem 
          className = 'todo__item'
          key = {tasks.id}
          {...tasks}
        />
      ))}
    </ul>
  )
}

export default TodoList