import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Counter from './Counter'
import LikeButton from './LikeButton'
import LudoBoard from './LudoBoard'
import ToDoList from './ToDoList'
import Lottery from'./Lottery'
function App() {
  return (
    <>
    {/* <h1>Hi I am Avni</h1> */}
    {/* <h1>Hi I am avni!</h1> */}
     {/* <Counter/> */}
     {/* <LikeButton/> */}
     {/* <LudoBoard/> */}
     {/* <ToDoList/> */}
     <Lottery n={3} winningSum={15}/>
    </>
  )
}

export default App
