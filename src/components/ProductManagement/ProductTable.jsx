import React from 'react';

const ProductTable = ({ products }) => {
    // console.log(products)
    return (
        <div>
            <h5>Total products: {products.length}</h5>

            <thead>
                <tr>
                    <th>No.</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Quantity</th>
                </tr>
            </thead>
            <tbody>
                {
                    products.map((data,index)=>
                        <tr>
                            <td>{index+1}</td>
                            <td>{data.name}</td>
                            <td>{data.price}</td>
                            <td>{data.quantity}</td>
                        </tr>
                    )
                }
            </tbody>
        </div>
    );
};

export default ProductTable;