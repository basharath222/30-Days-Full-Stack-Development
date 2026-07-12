import React from 'react'

function Header(props) {
    console.log("Header Printed")
  return (
    <>
    <h2>Header {props.newfn()}</h2>
    </>
  )
}

export default React.memo(Header)
