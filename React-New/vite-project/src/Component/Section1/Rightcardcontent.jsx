import React from 'react'

const Rightcardcontent = (props) => {
  return (
    <div>
         <div className='absolute top-0 left-0 h-full  w-full flex flex-col p-8 justify-between'>
        <h2 className='bg-white rounded-full w-10 h-10 flex justify-center font-bold items-center'>1</h2>
        <div>
          <p className='text-xl leading-normal text-white mb-10'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Harum dolore optio dolorum ut? Facilis</p>
          <div>
            <button className='bg-blue-500 text-white font-medium rounded-full px-8 py-2 '> {props.tag}</button>
            <button className='bg-blue-500 text-white rounded-full px-3 py-2 text-lg'><i className="ri-arrow-right-line"></i> </button>
          </div>
        </div>
        </div>  
    </div>
  )
}

export default Rightcardcontent