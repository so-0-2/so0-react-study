import { redirect } from 'react-router'
import { validateUser } from '@/utils'

export default async function guestOnly() {
  if (validateUser()) {
    return redirect('/')
  }
  return true
}
