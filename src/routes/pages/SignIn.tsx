import TextField from '@/components/TextField'
import Button from '@/components/Button'
import { useNavigate, useSearchParams } from 'react-router'
import { useState } from 'react'

export default function SignIn() {
  // const signIn = () => {}
  const navigate = useNavigate() // 페이지 이동을 위한 훅
  const [id, setId] = useState('')
  const [pw, setPw] = useState('')
  const [searchParams] = useSearchParams()
  const returnUrl = searchParams.get('returnUrl') // 로그인 후 이동할 URL
  function signIn() {
    //서버로 전송=> 로그인 승인 및 확인 =>  응답 => 페이지 이동
    if (id && pw) {
      const accessToken = 'fake_access_token'
      localStorage.setItem('samsung_token', accessToken)

      navigate(returnUrl || '/') // 로그인 성공 시 지정된 URL로 이동
    }

    // 로그인 실패 시 처리 (예: 에러 메시지 표시)
  }
  return (
    <>
      <h1>LogIn Page</h1>
      <form
        className="flex max-w-[300px] flex-col gap-2"
        onSubmit={event => {
          event.preventDefault()
        }}>
        <TextField
          label="ID"
          value={id}
          onChange={e => setId(e.target.value)}
        />
        <TextField
          label="PW"
          type="password"
          value={pw}
          onChange={e => setPw(e.target.value)}
        />
        <Button onClick={() => signIn()}>로그인</Button>
      </form>
    </>
  )
}
