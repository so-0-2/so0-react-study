import TodoCreator from '@/components/todos/TodoCreator'
import TodoFilter from '@/components/todos/TodoFilter'
import TodoList from '@/components/todos/TodoList'
export default function Todos() {
  return (
    <>
      <TodoCreator></TodoCreator>
      <TodoFilter></TodoFilter>
      <TodoList></TodoList>
    </>
  )
}
