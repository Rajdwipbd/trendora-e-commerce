import React from 'react';

const Modal2 = ({ product, isOpen, setIsOpen }) => {
  if (!isOpen || !product) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box w-11/12 max-w-3xl">

        <h3 className="font-bold text-xl mb-3">
          {product.name}
        </h3>

        <img
  src={product.image}
  alt={product.name}
  className="w-full h-72 object-cover rounded mb-3 transition-transform duration-300 hover:scale-105"
/>

        <p className="text-gray-600 mb-2">
          {product.info}
        </p>

        <p className="font-semibold text-lg">
          Price: $ {product.price}
        </p>

        <p className="text-sm text-gray-500 mt-1">
          Category: {product.category}
        </p>

        <div className="modal-action">
            
          <button
            onClick={() => setIsOpen(false)}
            className="btn"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

export default Modal2;