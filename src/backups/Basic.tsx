/* eslint-disable prettier/prettier */
import { useState } from 'react'

export default function App() {
  // let count = 0
  const [count, setCount] = useState(0)
  const [isActive, setIsActive] = useState(false)
  const [color, setColor] = useState('')
  // const [active, setActive] = useState('active')

  return (
    <>
      <h1 className={isActive ? 'active' : ''}>{count}</h1>
      <h2 style={{ color: color }}> Hello~! </h2>
      <input
        type="text"
        value={color}
        onChange={event => setColor(event.target.value)}
      />
      <button onClick={() => setIsActive(!isActive)}>Toggle</button>
      <input
        type="number"
        value={count}
        onChange={event => {
          setCount(Number(event.target.value))
        }}
      />
      <button
        onContextMenu={() => console.log(`우클릭`)}
        onClick={() => {
          const value = count + 1
          setCount(value)
          console.log(value)
        }}>
        클릭
      </button>
    </>
  )
}
