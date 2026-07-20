import React from 'react'
import { replace, useNavigate } from 'react-router-dom'

const NotFound = () => {
    const navigate = useNavigate();
  return (
    <div>
      page not found 404
    <br />
    Go home
      <button onClick={()=>navigate("/")} className='bg-blue-600'>HOME</button>
    </div>
  )
}

export default NotFound
