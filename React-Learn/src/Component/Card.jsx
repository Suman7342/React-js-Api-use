import React from 'react'

const Card = () => {
     const arr=[
        {user:"suman",
         age:25
        },
        {
         user:"mahi",
         age:27
        },
        {
            user:"manisha",
            age:29
        }
    
      ];
        arr.map(function(el){
        console.log(el.user);
        })
  return (
    <div>
   
    </div>
  )
}

export default Card
