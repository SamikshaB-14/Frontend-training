import React from 'react'
import { memo } from 'react'

const Header = () => {
    console.log("Header rendered !")
  return (
    <div>
        <h2>Header</h2>
    </div>
  )
}

export default memo(Header)