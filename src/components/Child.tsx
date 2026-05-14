import Parent from './Parent'

export default function Child() {
  const abc = 123
  return (
    <>
      <Parent
        title={abc}
        name={'Hello, Parent!'}
        onClick={() => console.log('Function called!')}
      />
    </>
  )
}
