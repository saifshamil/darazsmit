import React from 'react'

const Footer = () => {
  return (
    <div className='h-50 grid grid-cols-3'>

        <div className=''>
            <h1 className='m-5 text-xl ml-10'>Daraz International</h1>
            
           

           <div className='flex gap-10 ml-10'>
             <span><img className='w-10' src="./images/flag1.png" alt="" />pakistan</span>
            <span><img className='w-10' src="./images/flag2.png" alt="" />Bangladesh</span>
            <span><img className='w-10' src="./images/flag3.png" alt="" />Sirilanka</span>
            <span><img className='w-10' src="./images/flag4.png" alt="" />Myanmar</span>
            <span><img className='w-10' src="./images/flag5.png" alt="" />Nepal</span>
           </div>
                     

                   
    
        </div>

                <div className=''>
            <h1 className='m-5 text-xl ml-10'>Follow Us</h1>
            
           

           <div className='flex gap-10 ml-10'>
             <span><img className='w-10' src="./images/fol1.png" alt="" />pakistan</span>
            <span><img className='w-10' src="./images/fol2.png" alt="" />Bangladesh</span>
            <span><img className='w-10' src="./images/fol3.png" alt="" />Sirilanka</span>
            <span><img className='w-10' src="./images/fol4.png" alt="" />Myanmar</span>
          
           </div>
                     

                   
    
        </div>

        <div className='mt-18 text-2xl'>© Daraz 2026</div>
      
    </div>
  )
}

export default Footer
