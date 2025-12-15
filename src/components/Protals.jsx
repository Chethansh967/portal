import React from 'react'
import ReactDOM from 'react-dom'

function Protals() {
  return ReactDOM.createPortal (
      <h1>Welcome to portal</h1>,
      document.getElementById("portal")
  )
}

export default Protals

