import { create } from 'zustand'
import { combine, subscribeWithSelector } from 'zustand/middleware'
import axios from 'axios'

export interface Todo {
  id: string // 할 일 ID
  order: number // 할 일 순서
  title: string // 할 일 제목
  done: boolean // 할 일 완료 여부
  createdAt: string // 할 일 생성일
  updatedAt: string // 할 일 수정일
}

export type FilterStatus = 'all' | 'todo' | 'done'

const api = axios.create({
  baseURL: 'https://asia-northeast3-heropy-api.cloudfunctions.net/api/todos',
  headers: {
    'content-type': 'application/json',
    apikey: 'KDT8_bcAWVpD8',
    // username: 'KDT8_Samsung_JeongSoYoung'
    username: 'KDT8_ParkYoungWoong'
  }
})

export const useTodoStore = create(
  subscribeWithSelector(
    combine(
      {
        filterStatus: 'all' as FilterStatus,
        filteredTodos: [] as Todo[],
        todos: [] as Todo[],
        title: '',
        isLoadingForFetch: false,
        isLoadingForCreate: false
      },
      (set, get) => {
        function setFilterStatus(filterStatus: FilterStatus) {
          set({ filterStatus })
        }
        function setTitle(title: string) {
          set({ title })
        }
        async function fetchTodos() {
          try {
            set({ isLoadingForFetch: true })
            const { data } = await api.get('')
            set({ todos: data || [] })
          } catch (error) {
            console.log('fetch Todo error : ', error)
          } finally {
            set({ isLoadingForFetch: false })
          }
        }
        async function createTodo() {
          const { title } = get()
          if (!title.trim()) return
          try {
            set({ isLoadingForCreate: true })
            await api.post('', {
              title
            })
            setTitle('')
            await fetchTodos()
          } catch (error) {
            console.log('create Todo error : ', error)
          } finally {
            set({ isLoadingForCreate: false })
          }
        }
        async function updateTodo(todo: Todo) {
          await api.put(`/${todo.id}`, {
            title: todo.title,
            done: todo.done
          })
          await fetchTodos()
        }
        async function deleteTodo(todo: Todo) {
          await api.delete(`/${todo.id}`)
          fetchTodos()
        }
        return {
          setFilterStatus,
          setTitle,
          fetchTodos,
          createTodo,
          updateTodo,
          deleteTodo
        }
      }
    )
  )
)

function upateFilteredTodos() {
  const { todos, filterStatus } = useTodoStore.getState()
  useTodoStore.setState({
    filteredTodos: todos.filter(todo => {
      switch (filterStatus) {
        case 'todo':
          return !todo.done
        case 'done':
          return todo.done
        default:
          return true
      }
    })
  })
}

useTodoStore.subscribe(state => state.todos, upateFilteredTodos)
useTodoStore.subscribe(state => state.filterStatus, upateFilteredTodos)
