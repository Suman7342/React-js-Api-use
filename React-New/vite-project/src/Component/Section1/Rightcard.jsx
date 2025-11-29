import React from 'react'
import Rightcardcontent from './Rightcardcontent'
// import { ArrowRight } from 'lucide-react';


const Rightcard = (props) => {
  return (
    <div className='h-full w-80 rounded-3xl overflow-hidden relative shrink-0 '>
     <img className='w-full h-full object-cover absolute rounded-4xl' src={props.img}/>
      <Rightcardcontent  tag={props.tag}/>
    </div>
  )
}

export default Rightcard