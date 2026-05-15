import { useTodoStore } from '@/stores/todo'
import { useEffect } from 'react'
import Loader from '@/components/Loader'
import TodoItem from '@/components/todos/TodoItem'

export default function TodoList() {
  const todos = useTodoStore(s => s.filteredTodos)
  const fetchTodos = useTodoStore(s => s.fetchTodos)
  const isLoading = useTodoStore(s => s.isLoadingForFetch)
  //이렇게 쓰지마
  //todos가 변경되었을때, 다른 데이터가 변경되면, 그 데이터를 쓰는 컴포넌트가 rerendering 되는 문제가 발생 할 수 있다.
  //const {todos, fetchTodos} = useTodoStore();

  useEffect(() => {
    fetchTodos()
  }, [])

  return (
    <>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
        />
      ))}
      {isLoading && <Loader size={100} />}
    </>
  )
}
