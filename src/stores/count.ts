import { create } from 'zustand'
import {
  combine,
  subscribeWithSelector,
  persist,
  createJSONStorage
} from 'zustand/middleware'
// persist(미들웨어, 옵션객체)
// const customStorage = {
//   getItem(){},
//   setItem(){},
//   removeItem(){}
// }

export const useCountStore = create(
  persist(
    subscribeWithSelector(
      combine({ count: 0, double: 0 }, (set, get) => ({
        increase() {
          const { count } = get()
          set({
            count: count + 1
          })
        },
        decrease() {
          set(({ count }) => ({
            count: count - 1
          }))
        }
      }))
    ),
    {
      name: 'count-storage',
      // sessionStorage에 저장하도록 설정
      // customStorage 객체를 만들어서 사용 할 수도 있음
      storage: createJSONStorage(() => sessionStorage)
    }
  )
)

// useCountStore.subscribe(선택자함수, 실행할함수)
// 선택자 함수에서 선택된 값이 실행할 함수의 매개변수로 전달 됨
// setState 함수로 state를 변경
// count 가 변경될 때 마다 double 값을 count * 2로 변경
useCountStore.subscribe(
  state => state.count,
  count => {
    useCountStore.setState({
      double: count * 2
    })
  }
)
