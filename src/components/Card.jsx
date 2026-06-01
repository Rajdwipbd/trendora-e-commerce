import React from 'react'

const Card = ({product}) => {
  return (
    <div className="card bg-base-100 h-full shadow-sm">
  <figure>
    <img className='rounded'
      src={product.image}
      alt="Img" />
  </figure>
  <div className="card-actions justify-start my-2">
      <div className="badge badge-outline mx-2">{product.category}</div>
      
    </div>
  <div className="card-body">
    <h2 className="card-title">
     {product.name}
      <div className="badge badge-secondary">NEW</div>
    </h2>
    <p>{product.info}</p>
    <p>Price: {product.price}</p>
    
  </div>
  <div className='flex justify-between mx-2'>
    <button>Fav Icon</button>
    <button className='flex justify-end'><span className='bg-blue-500 px-1 rounded m-2'>Add to Card</span></button>
  </div>
</div>
  )
}

export default Card