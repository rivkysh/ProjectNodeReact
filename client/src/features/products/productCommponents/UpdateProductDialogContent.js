import { useUpdateProductMutation } from '../productApiSlice'
import { useState, useEffect } from "react"

export const UpdateProductDialogContent = ({ id, onClose }) => {
    const [updateProduct, { isSuccess }] = useUpdateProductMutation();

    const [dataProduct, setDataProduct] = useState({
        name: '',
        description: '',
        price: '',
        category: '',
        imageUrl: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setDataProduct({ ...dataProduct, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        updateProduct({ id, ...dataProduct });
    };

    useEffect(() => {
        if (isSuccess) {
            alert("המוצר עודכן בהצלחה");
            onClose();
        }
    }, [isSuccess]);

    return (
        <form onSubmit={handleSubmit} className="p-fluid">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" value={dataProduct.name} onChange={handleChange} required />
            <label htmlFor="description">Description</label>
            <input id="description" name="description" value={dataProduct.description} onChange={handleChange} required />
            <label htmlFor="price">Price</label>
            <input id="price" name="price" value={dataProduct.price} onChange={handleChange} required />
            <label htmlFor="category">Category</label>
            <input id="category" name="category" value={dataProduct.category} onChange={handleChange} required />
            <label htmlFor="imageUrl">Image URL</label>
            <input id="imageUrl" name="imageUrl" value={dataProduct.imageUrl} onChange={handleChange} required />
            <button type="submit">Update Product</button>
        </form>
    );
};
