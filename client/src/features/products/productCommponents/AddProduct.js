import { useState, useEffect } from "react"
import { useAddProductMutation } from "../productApiSlice"
import { useNavigate } from "react-router-dom";
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';


export const AddProduct = () => {
    const [newProduct, { isError, isLoading, error, isSuccess }] = useAddProductMutation()
    const navigate = useNavigate()
    const categories = [
    { label: 'בריכות', value: 'בריכות' },
    { label: 'ריהוט', value: 'ריהוט' },
    { label: 'ערסלים', value: 'ערסלים' }
];
const stoke=[
     { label: "INSTOCK", value: 'INSTOCK' },
    { label: 'LOWSTOCK', value: 'LOWSTOCK' },
    { label: 'OUTOFSTOCK', value: 'OUTOFSTOCK' }
]
    const [dataProduct, setDataProduct] = useState
        (
            {
                name: '',
                description: '',
                price: '',
                category: '',
                imageUrl: '',
                rating: '',
                inventoryStatus: ''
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

    const handleSubmit = () => {
        newProduct(dataProduct)
    }

    useEffect(() => {
        if (isSuccess) {
            alert("המוצר נוסף בהצלחה")
            navigate("/GetAllProducts")
        }
    }, [isSuccess])


    return (
        <div className="card_1">
            <div className="flex flex-column md:flex-row">
                <h1 >New Product</h1>
                <div className="w-full md:w-5 flex flex-column align-items-center justify-content-center gap-3 py-5">
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        </div>
                        <label className="w-6rem">Product Name</label>
                        <InputText onChange={(e) => handleChange(e)} value={dataProduct.name} name="name" id="name" type="text" className="w-12rem" />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">description</label>
                        <InputText onChange={(e) => handleChange(e)} value={dataProduct.description} name="description" id="description" type="text" className="w-12rem" />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">price</label>
                        <InputText onChange={(e) => handleChange(e)} value={dataProduct.price} name="price" id="price" type="Number" className="w-12rem" />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">category</label>
                        <Dropdown value={dataProduct.category}
                            options={categories}
                            onChange={(e) => setDataProduct({ ...dataProduct, category: e.value })}
                            className="w-12rem" />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">imageUrl</label>
                        <InputText onChange={(e) => handleChange(e)} value={dataProduct.imageUrl} name="imageUrl" id="imageUrl" type="text" className="w-12rem" />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">rating</label>
                        <InputText onChange={(e) => handleChange(e)} value={dataProduct.rating} name="rating" id="rating" type="Number" className="w-12rem" />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">invenStatus</label>
                        <Dropdown value={dataProduct.inventoryStatus}
                            options={stoke}
                            onChange={(e) => setDataProduct({ ...dataProduct, inventoryStatus: e.value })}
                            className="w-12rem" />
                    </div>

                    <Button onClick={(e) => handleSubmit(e)} label="הוספת המוצר" icon="pi pi-send" className="w-10rem mx-auto"></Button>
                </div>
            </div>
        </div>
    )
}