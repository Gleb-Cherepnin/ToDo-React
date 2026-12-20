import TodoItem from "./TodoItem";

const TodoList = (props) => {

  const{
    tasks = [],
    onDeleteTaskButtonClick,
    onTaskCompleteChange,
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
          onDeleteTaskButtonClick={onDeleteTaskButtonClick}
          onTaskCompleteChange={onTaskCompleteChange}
        />
      ))}
    </ul>
  )
}

export default TodoList