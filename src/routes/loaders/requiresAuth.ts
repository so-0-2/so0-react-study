import { redirect } from 'react-router'
import { validateUser } from '@/utils'
interface Context {
  request: Request
}

export default function requiresAuth({ request }: Context) {
  const url = new URL(request.url)
  return validateUser() ? true : redirect(`/signin?returnUrl=${url.pathname}`)
}
