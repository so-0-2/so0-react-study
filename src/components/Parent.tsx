interface Props {
  title: number
  name?: string
  onClick: () => void
}
export default function Parent({
  title: xyz,
  name: hello,
  onClick: abc
}: Props) {
  return (
    <>
      <h1>{xyz}</h1>
      <button onClick={abc}>{hello}</button>
    </>
  )
}
