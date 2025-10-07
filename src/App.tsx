import { useEffect, useState } from 'react'
import './App.css'
import apiClient from './api/APIClient'
import type { Pizza } from './types/pizza'

function App() {

  const [pizzak, setPizzak] = useState<Array<Pizza>>();

  useEffect(() =>{
    apiClient.get("/pizzak").then(e => setPizzak(e.data));
  },[])
  //    {pizzak?.forEach(element => <p>{element.nev}</p>)}  a foreach-nek nincs visszatérési értéke, a return értékhez map kell

  return (
    <>
    {pizzak?.map(element => <p>{element.nev}</p>)} 
    </>
  )
}

export default App
