import React from 'react';

const ProductForm = ({ handleProducts }) => {
    const handleSubmit = (e) =>{
        e.preventDefault();
        const name = e.target.name.value;
        const price = e.target.price.value;
        const quantity = e.target.quantity.value;

        const newProduct = {
            name,
            price,
            quantity
        }

        if(name.length===0){
            alert('please provide valid name');
            return;
        }else if(price.length === 0){
            alert('please provide price');
            return;
        }
        // console.log(newProduct);
        handleProducts(newProduct);
    }
    return (
        <div>
            <h1>Add your product</h1>
            <form onSubmit={handleSubmit}>
                <input type="name" name='name' placeholder='Name' />
                <br />
                <input type="price" name='price' placeholder='Price' />
                <br />
                <input type="quantity" name='quantity' placeholder='quantity' />
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default ProductForm;