
import React, { useState, useRef } from 'react';
import { Button } from 'primereact/button';
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { Rating } from 'primereact/rating';
import { classNames } from 'primereact/utils';
import { useGetAllProductQuery, useDeletProductMutation, useUpdateProductMutation } from "../productApiSlice";
import { useNavigate } from "react-router-dom";
import { Toast } from 'primereact/toast';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { Dialog } from 'primereact/dialog';

export const GetAllProduct = () => {
    const [layout, setLayout] = useState('grid');
    const [isEditOpen, setIsEditOpen] = useState(false);

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        category: "",
        price: 0,
        imageUrl: "",
        rating: 0,
        inventoryStatus: ""
    });

    const { data: products = [], refetch } = useGetAllProductQuery();
    const [deleteProduct] = useDeletProductMutation();
    const [updateProduct, { error: updateError }] = useUpdateProductMutation();
    const toast = useRef(null);
    const navigate = useNavigate();

    const openEditModalUpdate = (product) => {
        setSelectedProduct(product);
        setFormData({
            name: product.name,
            description: product.description,
            category: product.category,
            price: product.price,
            imageUrl: product.imageUrl,
            rating: product.rating,
            inventoryStatus: product.inventoryStatus
        });
        setIsEditOpen(true);
    };

    const handleEditSubmit = async () => {
       
            await updateProduct({ id: selectedProduct._id, ...formData })
            toast.current?.show({
                severity: 'success',
                summary: 'המוצר עודכן',
                detail: 'המוצר עודכן בהצלחה!',
                life: 3000
            });
            setIsEditOpen(false);
            refetch();
       
            
    };

    const handleEditChangeCustom = (value, field) => {
        setFormData((prev) => ({ ...prev, [field]: value.value }));
    };

    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleDelete = async (id) => {
        await deleteProduct(id);
        refetch();
    };

    const gridItem = (product) => (
        <div className="col-12 sm:col-6 lg:col-12 xl:col-4 p-2" key={product._id}>
            <div className="p-4 border-1 surface-border surface-card border-round">
                <div className="flex flex-wrap align-items-center justify-content-between gap-2">
                    <div className="flex align-items-center gap-2">
                        <i className="pi pi-tag"></i>
                        <span className="font-semibold">{product.category}</span>
                    </div>
                </div>
                <div className="flex flex-column align-items-center gap-3 py-5">
                    <img className="w-9 shadow-2 border-round" src={`/images/${product.imageUrl}`} alt={product.name} />
                    <div className="text-2xl font-bold">{product.name}</div>
                    <Rating value={product.rating} readOnly cancel={false} />
                </div>
                <div className="flex align-items-center justify-content-between">
                    <span className="text-2xl font-semibold">${product.price}</span>
                    <Button icon="pi pi-trash" className="p-button-rounded" onClick={() => handleDelete(product._id)} />
                    <Button icon="pi pi-pencil" className="p-button-rounded p-button-info" onClick={() => openEditModalUpdate(product)} />
                </div>
            </div>
        </div>
    );

    const listItem = (product, index) => (
        <div className="col-12" key={product._id}>
            <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })}>
                <img className="w-9 sm:w-16rem xl:w-10rem shadow-2 block mx-auto border-round" src={`/images/${product.imageUrl}`} alt={product.name} />
                <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
                    <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                        <div className="text-2xl font-bold text-900">{product.name}</div>
                        <Rating value={product.rating} readOnly cancel={false} />
                        <div className="flex align-items-center gap-3">
                            <span className="flex align-items-center gap-2">
                                <i className="pi pi-tag"></i>
                                <span className="font-semibold">{product.category}</span>
                            </span>
                        </div>
                    </div>
                    <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
                        <span className="text-2xl font-semibold">${product.price}</span>
                        <Button icon="pi pi-trash" className="p-button-rounded" onClick={() => handleDelete(product._id)} />
                        <Button icon="pi pi-pencil" className="p-button-rounded p-button-info" onClick={() => openEditModalUpdate(product)} />
                    </div>
                </div>
            </div>
        </div>
    );

    const itemTemplate = (product, layout, index) => {
        if (!product) return null;
        return layout === 'list' ? listItem(product, index) : gridItem(product);
    };

    const listTemplate = (products, layout) => (
        <div className="grid grid-nogutter">
            {products.map((product, index) => itemTemplate(product, layout, index))}
        </div>
    );

    const header = () => (
        <div className="flex justify-content-end">
            <Button className="newProd" icon="pi pi-plus" label="New" onClick={() => navigate("/addProduct")} />
            <DataViewLayoutOptions layout={layout} onChange={(e) => setLayout(e.value)} />
        </div>
    );

    return (
        <>
            <Toast ref={toast} />
            <div className="card">
                <DataView value={products} listTemplate={listTemplate} layout={layout} header={header()} />
            </div>

            <Dialog
                header="עריכת מוצר"
                visible={isEditOpen}
                style={{ width: '30vw' }}
                onHide={() => setIsEditOpen(false)}
                modal
            >
                <div className="p-fluid formgrid grid">
                    <div className="field col-12">
                        <label>name</label>
                        <InputText name="name" value={formData.name} onChange={handleEditChange} />
                    </div>
                    <div className="field col-12">
                        <label>description</label>
                        <InputText name="description" value={formData.description} onChange={handleEditChange} />
                    </div>
                    <div className="field col-12">
                        <label>category</label>
                        <InputText name="category" value={formData.category} onChange={handleEditChange} />
                    </div>
                    <div className="field col-12">
                        <label>price</label>
                        <InputNumber name="price" value={formData.price} onChange={(e) => handleEditChangeCustom(e, "price")} />
                    </div>
                    <div className="field col-12">
                        <label>imageUrl</label>
                        <InputText name="imageUrl" value={formData.imageUrl} onChange={handleEditChange} />
                    </div>
                    <div className="field col-12">
                        <label>rating</label>
                        <InputNumber name="rating" value={formData.rating} onChange={(e) => handleEditChangeCustom(e, "rating")} />
                    </div>
                    <div className="field col-12">
                        <label>inventoryStatus</label>
                        <InputText name="inventoryStatus" value={formData.inventoryStatus} onChange={handleEditChange} />
                    </div>

                    <Button label="שמור שינויים" icon="pi pi-check" onClick={handleEditSubmit} />
                </div>
            </Dialog>
        </>
    );
};