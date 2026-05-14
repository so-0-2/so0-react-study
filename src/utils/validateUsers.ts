export default function validateUser() {
  const token = localStorage.getItem('samsung_token')
  return !!token
}
