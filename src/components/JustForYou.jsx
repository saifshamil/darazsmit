import Cards from "./cards/Cards"

const JustForYou = () => {

      const products = [
    {
      image: '/images/card1.avif',
      title: 'Washing Machine',
      price: 'Rs.42,900',
      oldPrice: 'Rs.49,000',
      discount: '-12%'
    },
    {
      image:'/images/card2.avif',
      title: 'Air Bads',
      price: 'Rs.18,750',
      oldPrice: 'Rs.22,000',
      discount: '-15%'
    },
    {
      image: '/images/card3.avif',
      title: 'Women Bags',
      price: 'Rs.2,499',
      oldPrice: 'Rs.2,999',
      discount: '-17%'
    },
    {
      image: '/images/card4.avif',
      title: 'YM Traders Pack of 12 pieces',
      price: 'Rs.12,300',
      oldPrice: 'Rs.14,000',
      discount: '-12%'
    },
    {
      image: '/images/card5.avif',
      title: 'Tea Whitener - NESTLE EVERYDAY Powder 850g',
      price: 'Rs.3,150',
      oldPrice: 'Rs.3,500',
      discount: '-10%'
    },
        {
      image: '/images/card6.avif',
      title: 'Washing Machine',
      price: 'Rs.42,900',
      oldPrice: 'Rs.49,000',
      discount: '-12%'
    },
    {
      image:'/images/card7.avif',
      title: 'Air Bads',
      price: 'Rs.18,750',
      oldPrice: 'Rs.22,000',
      discount: '-15%'
    },
    {
      image: '/images/card8.avif',
      title: 'Women Bags',
      price: 'Rs.2,499',
      oldPrice: 'Rs.2,999',
      discount: '-17%'
    },
    {
      image: '/images/card9.avif',
      title: 'YM Traders Pack of 12 pieces',
      price: 'Rs.12,300',
      oldPrice: 'Rs.14,000',
      discount: '-12%'
    },
    {
      image: '/images/card10.avif',
      title: 'Tea Whitener - NESTLE EVERYDAY Powder 850g',
      price: 'Rs.3,150',
      oldPrice: 'Rs.3,500',
      discount: '-10%'
    },
        {
      image: '/images/card11.avif',
      title: 'YM Traders Pack of 12 pieces',
      price: 'Rs.12,300',
      oldPrice: 'Rs.14,000',
      discount: '-12%'
    },
    {
      image: '/images/card12.avif',
      title: 'Tea Whitener - NESTLE EVERYDAY Powder 850g',
      price: 'Rs.3,150',
      oldPrice: 'Rs.3,500',
      discount: '-10%'
    },
        {
      image: '/images/card13.avif',
      title: 'Washing Machine',
      price: 'Rs.42,900',
      oldPrice: 'Rs.49,000',
      discount: '-12%'
    },
    {
      image:'/images/card14.avif',
      title: 'Air Bads',
      price: 'Rs.18,750',
      oldPrice: 'Rs.22,000',
      discount: '-15%'
    },
    {
      image: '/images/card15.avif',
      title: 'Women Bags',
      price: 'Rs.2,499',
      oldPrice: 'Rs.2,999',
      discount: '-17%'
    },
    {
      image: '/images/card16.avif',
      title: 'YM Traders Pack of 12 pieces',
      price: 'Rs.12,300',
      oldPrice: 'Rs.14,000',
      discount: '-12%'
    },
    {
      image: '/images/card17.avif',
      title: 'Tea Whitener - NESTLE EVERYDAY Powder 850g',
      price: 'Rs.3,150',
      oldPrice: 'Rs.3,500',
      discount: '-10%'
    },
        {
      image: '/images/card18.avif',
      title: 'Tea Whitener - NESTLE EVERYDAY Powder 850g',
      price: 'Rs.3,150',
      oldPrice: 'Rs.3,500',
      discount: '-10%'
    }

  ]

  return (
    <>
    <h1 className="mt-15 text-3xl ml-90">Just For You</h1>
    <div className='h-screen bg-slate-100 w-300 m-auto mb-18'>

         
          <div className="grid grid-cols-6 row-3 h-100">
            {products.map((p, i) => (
              <Cards key={i} {...p} />
            ))}
          </div>

    </div>
  
  </>)
}

export default JustForYou