import React, { useContext } from 'react'
// import { AppContext } from './context'
import { useGlobalContext } from './context'
import Movie from './Movie';
import Search from './Search'

const Home = () => {
    // const name=useContext(AppContext);
    const name=useGlobalContext();
  return (
    <>
    <Search/>
    <Movie/>
    </>
  )
}

export default Home