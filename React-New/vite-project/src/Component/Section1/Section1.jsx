import React from 'react'
import Cardbar from './Cardbar'
import Pagecontent from './Pagecontent'

const Section1 = (props) => {

  return (
    <div className='h-screen w-full bg-stone-300'>  
      <Cardbar/>
      <Pagecontent users={props.user}/>
    </div>
  )
}

export default Section1
