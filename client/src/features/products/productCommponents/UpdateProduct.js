import { useUpdateProductMutation } from '../productApiSlice'
import { useState, useEffect } from "react"
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom"
export const UpdateProduct = () => {
    const [updateProduct, { isError, isLoading, error, isSuccess }] = useUpdateProductMutation();
    const { id } = useParams();
    const navigate = useNavigate();
    const [dataProduct, setDataProduct] = useState
        (
            {
                name: '',
                description: '',
                price: '',
                category: '',
                imageUrl: ''
            }
        )
    const handleChange = (e) => {
        const { name, value } = e.target
        setDataProduct({
            ...dataProduct,
            [name]: value
        }
        )
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        updateProduct({ id, ...dataProduct });
    };
    useEffect(() => {
        if (isSuccess) {
            alert("המוצר עודכן בהצלחה")
            navigate("/GetAllProducts")
        }

    }, [isSuccess])
    return (
        <>
            <form onSubmit={(e) => handleSubmit(e)}>
                <label htmlFor="name">name:</label>
                <input onChange={(e) => handleChange(e)} id="name" name="name" required></input>
                <label htmlFor="description">description:</label>
                <input onChange={(e) => handleChange(e)} id="description" name="description" required></input>
                <label htmlFor="price">price:</label>
                <input onChange={(e) => handleChange(e)} id="price" name="price" required></input>
                <label htmlFor="category">category:</label>
                <input onChange={(e) => handleChange(e)} id="category" name="category" required></input>
                <label htmlFor="imageUrl">imageUrl:</label>
                <input onChange={(e) => handleChange(e)} id="imageUrl" name="imageUrl" required></input>
                <button type="submit">UpdadeProduct</button>
            </form>
        </>
    )
}

