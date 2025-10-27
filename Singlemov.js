import React from 'react'
import { useParams } from 'react-router-dom'

const Singlemov = () => {
    const {id}= useParams();
  return (
    <div>Singlemov {id}</div>
  )
}

export default Singlemov