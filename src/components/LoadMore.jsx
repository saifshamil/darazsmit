

const LoadMore = () => {
    return (

        <>
            <div className='bg-[#F4F4F6] h-150 m-auto grid grid-cols-5'>
                <button className="h-15 mt-15 text-3xl ml-200 text-cyan-600 w-100 border p-2 hover:bg-cyan-600 hover:text-white">Load more</button>

                <ul className='mt-40 text-[#252C7A]'>
                    <li className='text-2xl'>Customer Care</li>
                    <li>Help Center</li>
                    <li>How to Buy</li>
                    <li>Corporate & Bulk Purchasing</li>
                    <li>Returns & Refunds</li>
                    <li>Daraz Shop</li>
                    <li>Contact Us</li>
                    <li>Purchase Protection</li>
                    <li>Daraz Pick up Points</li>
                </ul>

                <ul className='mt-40 text-[#252C7A]'>
                    <li className='text-2xl'>Daraz</li>
                    <li>About Us</li>
                    <li>Digital Payments</li>
                    <li>Daraz Donates</li>
                    <li>Daraz Blog</li>
                    <li>Terms & Conditions</li>
                    <li>Privacy Policy</li>
                    <li>NTN Number : 4012118-6</li>
                    <li>STRN Number : 1700401211818</li>
                    <li>Online Shopping App</li>
                    <li>Online Grocery Shopping</li>
                    <li>Daraz Exclusive</li>
                    <li>Daraz University</li>
                    <li>Sell on Daraz</li>
                    <li>Join Daraz Affiliate Program</li>
                </ul>

                <div className='flex mt-40 gap-2'>
                    <img src="./images/logo2.png" alt="" className='w-12 h-12' />
                    <div>
                        <h1 className='text-[#FD431A]'>Happy Shopping</h1>
                        <h1 className='text-[#252C7A]'>Download App</h1>
                    </div>
                </div>

                <div className='mt-40 flex flex-col gap-5'>
                    <img src="./images/app1.png" alt="" className='w-40 h-15' />
                    <img src="./images/app2.png" alt="" className='w-40 h-15'/>
                    <img src="./images/app3.png" alt="" className='w-40 h-15' />
                </div>







            </div>
        </>)
}

export default LoadMore