import React from 'react'
import Rightcard from './Rightcard'

const Rightcontent = (props) => {

  
  return (
    <div id="right" className='h-[93%] flex flex-nowrap gap-10 w-2/3  p-6 overflow-x-auto'>
       {props.users.map(function(e){
        return <Rightcard img={e.img} tag={e.tag}/>;
       })}
        
    </div>
  )
}

export default Rightcontent