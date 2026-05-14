import { create } from 'zustand'
import { combine } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
create(
  immer(
    combine(
      {
        user: {
          name: '홍길동',
          age: 30,
          address: {
            city: '서울',
            emails: ['aa@bb.com', 'cc@dd.com']
          }
        }
      },
      set => ({
        setFirstEmail(email: string) {
          set(state => {
            // immer 라이브러리를 사용하기 때문에 아래와 같이 state를 직접 변경하는 방식으로 작성할 수 있다.
            state.user.address.emails[0] = email
          })
        }
      })
    )
  )
)
