import React from 'react';

const Modal = ({
  cartData,
  isOpen,
  setIsOpen,
  handleRemoveFromCart
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box w-11/12 max-w-5xl">

        <h3 className="font-bold text-lg mb-4">
          Cart Items ({cartData.length})
        </h3>

        <div className="space-y-3 overflow-y-auto">

          {
            cartData.length === 0 ? (
              <p className="text-gray-500">Cart is empty</p>
            ) : (
              cartData.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between border p-2 rounded"
                >

                  <div className="flex items-center gap-3">

                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-12 object-cover rounded"
                    />

                    <div>
                      <h4 className="font-semibold">
                        {product.name}
                      </h4>

                      <p className="text-sm text-gray-500">
                        $ {product.price}
                      </p>
                    </div>

                  </div>

                  {/* REMOVE BUTTON */}
                  <button
                    onClick={() => handleRemoveFromCart(product.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Remove
                  </button>

                </div>
              ))
            )
          }

        </div>

        <div className="flex justify-between modal-action mt-4">
          <button className='bg-blue-500 text-white rounded px-3'>Order</button>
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

export default Modal;