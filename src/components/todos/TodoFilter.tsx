import { useTodoStore } from '@/stores/todo'

export default function TodoFilter() {
  const setFilterStaus = useTodoStore(s => s.setFilterStatus)
  return (
    <>
      <button
        onClick={() => {
          setFilterStaus('all')
        }}>
        전체
      </button>
      <button
        onClick={() => {
          setFilterStaus('todo')
        }}>
        할일
      </button>
      <button
        onClick={() => {
          setFilterStaus('done')
        }}>
        완료
      </button>
    </>
  )
}
