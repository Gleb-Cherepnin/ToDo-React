import AddTaskForm from "./AddTaskForm";
import SearchTaskForm from "./SearchTaskForm";
import TodoInfo from "./TodoInfo";
import TodoList from "./TodoList";

const Todo = () => {

  const tasks = [
    { id: 'task-1', title: 'Купить молоко', isDone: false },
    { id: 'task-2', title: 'Погладить кота', isDone: true }
  ]


  const delteAllTasks = () => {
    console.log('удаляем все задачи ')
  }

  const deleteTask = (taskId) => {
    console.log(`удаляем задачу с ${taskId}`)
  }

  const toggleTaskComplete = (taskId, isDone) => {
    console.log(`задача ${taskId} ${isDone ? 'выполнена' : 'не выполнена'}`)
  }

  const filterTasks = (query) => {
    console.log(`Поиск: ${query}`)
  }

  const addTask = () => {
    console.log('Задача добавлена')
  }

  return(
    <div className="todo">
      <h1 className="todo__title">To Do List</h1>
      <AddTaskForm
        addTask={addTask}
      />
      <SearchTaskForm 
        onSearchInput={filterTasks}
      />
      <TodoInfo 
        total={tasks.length}
        done={tasks.filter(({isDone}) => isDone).length}
        onDeleteAllButtonClick={delteAllTasks}
      />
      <TodoList 
      tasks={tasks}
      onDeleteTaskButtonClick={deleteTask}
      onTaskCompleteChange={toggleTaskComplete}
      />
    </div>
  )
}

export default Todo

