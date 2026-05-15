import { useTodoStore, type Todo } from '@/stores/todo'
import { useState, useRef, useEffect } from 'react'

interface Props {
  todo: Todo
}

export default function TodoItem({ todo }: Props) {
  const [isEditMode, setIsEditMode] = useState(false)
  const [title, setTitle] = useState(todo.title)
  const [done, setDone] = useState(todo.done)
  const inputRef = useRef<HTMLInputElement>(null)
  const updateTodo = useTodoStore(s => s.updateTodo)
  const deleteTodo = useTodoStore(s => s.deleteTodo)

  useEffect(() => {
    if (isEditMode) inputRef.current?.focus()
  }, [isEditMode])

  useEffect(() => {
    if (done === todo.done) return
    updateTodo({
      ...todo,
      done
    })
  }, [done])

  function onEditMode() {
    setIsEditMode(true)
    // 비동기 작엄이기때문에 inputRef가 화면에 렌더링 되기 전이라 요소가 null, 동작하지 않음
    // useEffect를 사용해야함
    // inputRef.current?.focus()
  }

  function offEditMode(isSave: boolean = false) {
    setIsEditMode(false)
    if (!isSave) setTitle(todo.title)
  }

  function saveTodo() {
    if (!title.trim()) return
    if (title.trim() === todo.title) return
    updateTodo({
      ...todo,
      title,
      done: todo.done
    })
    offEditMode(true)
  }

  return (
    <div className="flex items-center gap-2 hover:bg-gray-100">
      <input
        type="checkbox"
        checked={done}
        onChange={e => setDone(e.target.checked)}
      />
      {isEditMode ? (
        <>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            onKeyDown={e => {
              if (e.nativeEvent.isComposing) return //react 용
              if (e.key === 'Enter') saveTodo()
              if (e.key == 'Escape') offEditMode()
            }}
            ref={inputRef}
          />
          <button onClick={() => offEditMode()}>취소</button>
          <button onClick={() => saveTodo()}>저장</button>
          <button onClick={() => deleteTodo(todo)}>삭제</button>
        </>
      ) : (
        <>
          <h3 className="grow">{todo.title}</h3>
          <button onClick={() => onEditMode()}>수정</button>
        </>
      )}
    </div>
  )
}
