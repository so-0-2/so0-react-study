import { useTodoStore } from '@/stores/todo'
import TextField from '@/components/TextField'
import Button from '@/components/Button'

export default function TodoCreator() {
  const title = useTodoStore(s => s.title)
  const setTitle = useTodoStore(s => s.setTitle)
  const createTodo = useTodoStore(s => s.createTodo)
  const isLoading = useTodoStore(s => s.isLoadingForCreate)

  return (
    <div className="flex gap-2">
      <TextField
        value={title}
        placeholder="할일 입력"
        disabled={isLoading}
        onChange={e => setTitle(e.target.value)}
        onKeyDown={e => {
          //for mac os using korean
          //if(e.isComposing) return // 일반 javascript
          if (e.nativeEvent.isComposing) return //react 용
          if (e.key === 'Enter') createTodo()
        }}></TextField>
      <Button
        loading={isLoading}
        disabled={isLoading}
        onClick={() => createTodo()}>
        추가
      </Button>
    </div>
  )
}
