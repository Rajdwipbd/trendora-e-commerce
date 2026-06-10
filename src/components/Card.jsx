import React from 'react';

const Card = ({ product, handleCartData, handleDetails }) => {
  return (
    <div className="card bg-base-100 h-full shadow-2xl">

      {/* IMAGE */}
      <figure>
        <img
          className="rounded"
          src={product.image}
          alt={product.name}
        />
      </figure>

      {/* TOP INFO */}
      <div className="card-actions justify-between mx-2 my-2">
        <div className="badge badge-outline mx-2">
          {product.category}
        </div>

        <button
          onClick={() => handleDetails(product)}
          className="text-sm text-white btn btn-info " 
        >
          Details
        </button>
      </div>

      {/* BODY */}
      <div className="card-body">
        <h2 className="card-title">
          {product.name}
          <div className="badge badge-secondary">NEW</div>
        </h2>

        <p>{product.info}</p>

        <p className="font-semibold">
          Price: $ {product.price}
        </p>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex justify-between mx-2 my-2">

        {/* Wishlist icon (future use) */}
        <button className="btn btn-circle">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2.5"
            stroke="currentColor"
            className="size-[1.2em]"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
            />
          </svg>
        </button>

        {/* ADD TO CART */}
        <button
          onClick={() => handleCartData(product)}
          className="btn btn-info"
        >
          Add to cart
        </button>

      </div>
    </div>
  );
};

export default Card;