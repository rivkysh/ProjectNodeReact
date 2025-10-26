
import React, { useState, useEffect, useRef } from 'react';
import { Button } from 'primereact/button';
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { Rating } from 'primereact/rating';
import { Tag } from 'primereact/tag';
import { classNames } from 'primereact/utils';
import { useGetAllProductQuery } from "../../products/productApiSlice";
import { useAddToBasketMutation } from "../BasketApiSlice"
import { Link, Navigate } from "react-router-dom";
import { Toast } from 'primereact/toast';
import { Image } from 'primereact/image';
import { InputText } from 'primereact/inputtext';
import { useNavigate } from 'react-router-dom';
export const AddToBasket = () => {


    const [layout, setLayout] = useState('grid');
    const [showSuccess, setShowSuccess] = useState(false);

    const { isLoading, data: products = [] } = useGetAllProductQuery();
    const [addB, { isSuccess, error, isError }] = useAddToBasketMutation();
    const toast = useRef(null);
    const navigate = useNavigate()

    const show = () => {
        if (toast.current) {
            toast.current.show({
                severity: 'success',
                summary: 'המוצר נוסף',
                detail: 'המוצר נוסף בהצלחה לסל הקניות!',
                life: 3000
            });
        }
    };
    const getSeverity = (product) => {
        switch (product.inventoryStatus) {
            case 'INSTOCK':
                return 'success';

            case 'LOWSTOCK':
                return 'warning';

            case 'OUTOFSTOCK':
                return 'danger';

            default:
                return null;
        }
    };
    const search = (val) => {

        return (
            <>
                {products.map = (e) => {

                }}
            </>
        )
    }
    const oneProde = (id) => {
        navigate(`/GetOneProduct/${id}`)
    }

    const listItem = (product, index) => {
        return (

            <div className="col-12" key={product._id}>
                <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })}>
                    <button onClick={() => oneProde(product._id)}>
                        <Image className="w-9 sm:w-16rem xl:w-10rem shadow-2 block xl:block mx-auto border-round" src={`/images/${product.imageUrl}`} alt={product.name} width="130" preview /></button>
                    <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
                        <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                            <div className="text-2xl font-bold text-900">{product.name}</div>
                            <Rating value={product.rating} readOnly cancel={false}></Rating>
                            <div className="flex align-items-center gap-3">
                                <span className="flex align-items-center gap-2">
                                    <i className="pi pi-tag"></i>
                                    <span className="font-semibold">{product.category}</span>
                                    {/* <Button style={{ backgroundColor: '#4CAF50', border: 'none', width: '2cm', color: 'white' }}onClick={() => oneProde(product._id)}>פרטים</Button> */}
                                </span>

                            </div>
                        </div>
                        <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
                            <span className="text-2xl font-semibold">₪
                                {product.price}</span>
                            <Tag value={product.inventoryStatus} severity={getSeverity(product)}></Tag>
                            <Button icon="pi pi-shopping-cart" className="p-button"
                                style={{ backgroundColor: '#4CAF50', border: 'none', width: '3cm', color: 'white' }}
                                onClick={() => addToBAsket(product._id)}></Button>

                        </div>
                    </div>

                </div>

            </div>

        );

    };


    const gridItem = (product) => {
        return (

            <div className="col-12 sm:col-6 lg:col-12 xl:col-4 p-2" key={product._id}
                >

                <div className="p-4 border-1 surface-border surface-card border-round">

                    <div className="flex flex-wrap align-items-center justify-content-between gap-2">
                        <div className="flex align-items-center gap-2">
                            <i className="pi pi-tag"></i>
                            <span className="font-semibold">{product.category}</span>
                            <Tag value={product.inventoryStatus} severity={getSeverity(product)}></Tag>
                        </div>
                    </div>
                    <div className="flex flex-column align-items-center gap-3 py-5">
                        <Image className="w-9 shadow-2 border-round" src={`/images/${product.imageUrl}`} alt={product.name} width="280" preview />
                        <div className="text-2xl font-bold">{product.name}</div>
                        <Rating value={product.rating} readOnly cancel={false}></Rating>
                    </div>
                    <div className="flex align-items-center justify-content-between">
                        <span className="text-2xl font-semibold">₪{product.price}</span>
                        <Button icon="pi pi-shopping-cart" className="p-button"
                            style={{ backgroundColor: '#4CAF50', border: 'none', width: '3cm', color: 'white' }}
                            onClick={() => addToBAsket(product._id)}></Button>
                       
                        <Button className="p-button" onClick={() => oneProde(product._id)}
                            style={{ backgroundColor: '#4CAF50', border: 'none', width: '2cm', color: 'white' }}>פרטים נוספים</Button>
                    </div>

                </div>
            </div>
        );
    };
    const addToBAsket = (id) => {
        const t = localStorage.getItem("token")
        addB({ id, t })
    }
    const itemTemplate = (product, layout, index) => {
        if (!product) {
            return;
        }

        if (layout === 'list') return listItem(product, index);
        else if (layout === 'grid') return gridItem(product);
    };

    const listTemplate = (products, layout) => {
        return <div className="grid grid-nogutter">{products.map((product, index) => itemTemplate(product, layout, index))}</div>;
    };

    const header = () => {
        return (
            <div className="flex justify-content-end">
                <DataViewLayoutOptions layout={layout} onChange={(e) => setLayout(e.value)} />
            </div>
        );


    };
    useEffect(() => {
        if (isSuccess) {
            show()
            // setShowSuccess(true);
            // setTimeout(() => setShowSuccess(false), 3000); // יעלם אחרי 3 שניות
        }
        if (isError)
            alert(JSON.stringify(error))
    }, [isSuccess, isError])
    return (
        <>
            <Toast ref={toast} />
            <div className="card">
                <DataView value={products} listTemplate={listTemplate} layout={layout} header={header()} />
                <div className="card flex justify-content-center">
                </div>
            </div>
        </>
    )

}