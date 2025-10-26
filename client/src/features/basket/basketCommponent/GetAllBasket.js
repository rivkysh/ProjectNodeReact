import React, { useEffect, useRef, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Rating } from 'primereact/rating';
import { Tag } from 'primereact/tag';
import { useGetAllBasketQuery } from '../BasketApiSlice';
import { useDeleteBasketMutation } from "../BasketApiSlice";
import { useUpdateCountMutation } from "../BasketApiSlice"
import { Image } from 'primereact/image';
import { Toast } from 'primereact/toast';
import { Dialog } from 'primereact/dialog';
import { OrderList } from 'primereact/orderlist';
import{ useClearBasketMutation}from "../BasketApiSlice"
import { useNavigate } from 'react-router-dom';
export const GetAllBasket = () => {
    const t = localStorage.getItem("token")
    const { isLoading, error, data = {}, refetch } = useGetAllBasketQuery(t);
    const [deleteId, { isError, isSuccess, }] = useDeleteBasketMutation();
    const [clear,{isSuccess:ClearBasketS}]=useClearBasketMutation();
    const [countProduct] = useUpdateCountMutation();
    const toast = useRef(null);
    const [visible, setVisible] = useState(false);
    const [products, setProducts] = useState([]);
    const navigat=useNavigate()
    useEffect(() => {
        if(ClearBasketS){
           alert("הזמנתך התקבלה בהצלחה!🎈🎈")
           navigat("/AddToBasket")
        }
    }, [ClearBasketS]);

    const show = () => {
        if (toast.current) {
            toast.current.show({
                severity: 'success',
                summary: "המוצר נמחק מסל הקניות",
                detail: "המוצר נמחק בהצלחה מסל הקניות🛒",
                life: 3000
            });
        }
    };



    const basketItems = data?.products || [];

    useEffect(() => {
        console.log("basket data:", data);
    }, [data]);

    const formatCurrency = (value) => {
        return value?.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    };

    const imageBodyTemplate = (rowData) => {
        return (
            <Image
                src={`/images/${rowData.product?.imageUrl}`}
                alt={rowData.product?.name}
                width='80'
                preview
                className="w-6rem shadow-2 border-round"
            />
        );
    };

    const priceBodyTemplate = (rowData) => {
        return formatCurrency(rowData.product?.price);
    };

    const ratingBodyTemplate = (rowData) => {
        return <Rating value={rowData.product?.rating} readOnly cancel={false} />;
    };

    const handleDecrease = async (rowData) => {

        const tav = "-"
        const res = await countProduct({ id: rowData.product._id, tav, token: t });
        // alert("countProduct result", res);
        await refetch()

    }
    const handleIncrease = async (rowData) => {
        const tav = "+"
        const res = await countProduct({ id: rowData.product._id, tav, token: t });
        //alert("countProduct result", res);
        await refetch();
    };

    const handleDelete = (rowData) => {
        const confirmDelete = window.confirm("האם את בטוחה שברצונך למחוק את המוצר מהסל?");
        // alert(rowData.product._id);
        deleteId({ id: rowData.product._id, token: t })
    }
    useEffect(() => {
        if (isSuccess) {
            show()
        }
        if (isError)
            alert(JSON.stringify(error))
    }, [isSuccess, isError])

    const getSeverity = (rowData) => {
        switch (rowData.product?.inventoryStatus) {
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

    const header = (
        <div className="flex flex-wrap align-items-center justify-content-between gap-2">
            <span className="text-xl text-900 font-bold">{`Shopping cart user: ${data?.user?.username}`}</span>
            <Button label="סיום הזמנה ותשלום" icon="pi pi-check" onClick={() => setVisible(true)}></Button>
        </div>
    );

    const footer = ` In total there are ${basketItems.length} products in the basket.`;
    const itemTemplate = (item) => {
        return (
            <>
                <div className="flex flex-wrap p-2 align-items-center gap-3">
                    <img className="w-4rem shadow-2 flex-shrink-0 border-round" src={`/images/${item.image}`} alt={item.name} />
                    <div className="flex-1 flex flex-column gap-2 xl:mr-8">
                        <span className="font-bold">{item.name}</span>
                        <div className="flex align-items-center gap-2">
                            <i className="pi pi-tag text-sm"></i>
                            <span>{item.category}</span>
                        </div>
                    </div>
                    <span className="font-bold text-900">${item.price}</span>
                </div>
            </>
        );
    };
const clearBasket=()=>{
   const id= localStorage.getItem("id")
   clear({id,t})
}
    return (
        <><Toast ref={toast} />
            <div className="card">
                <DataTable value={basketItems} header={header} footer={footer} tableStyle={{ minWidth: '60rem' }}>
                    <Column field="product.name" header="Name" />
                    <Column header={<span>
                        <i className="pi pi-image" style={{ marginRight: '0.5rem' }}></i>
                        Image
                    </span>} body={imageBodyTemplate} />

                    <Column field="product.price" header="Price" body={priceBodyTemplate} />
                    <Column field="product.category" header="Category" />
                    {/* <Column field="product.rating" header="Reviews" body={ratingBodyTemplate} /> */}

                    <Column header="Delete" body={(rowData) => (
                        <Button icon="pi pi-trash" className="p-button-rounded p-button-text"
                            style={{ color: 'white', backgroundColor: 'red' }} onClick={() => handleDelete(rowData)} />)} />

                    <Column
                        body={(rowData) => (
                            <div className="flex align-items-center justify-content-center gap-2">
                                <Button
                                    icon="pi pi-minus-circle"
                                    className="p-button-rounded p-button-text"
                                    style={{ color: 'blue' }}
                                    onClick={() => handleDecrease(rowData)}
                                />
                                <span className='num'>{rowData.quantity}</span>
                                <Button
                                    icon="pi pi-plus-circle"
                                    className="p-button-rounded p-button-text"
                                    style={{ color: 'green' }}
                                    onClick={() => handleIncrease(rowData)}
                                />
                            </div>
                        )}
                    />

                </DataTable>
            </div>

            <Dialog visible={visible} style={{ width: '50vw' }}
                onHide={() => { if (!visible) return; setVisible(false); }}>

                <OrderList dataKey="id" value={data.products?.map(p => ({
                    id: p.product._id,
                    name: p.product.name,
                    image: p.product.imageUrl,
                    category: p.product.category,
                    price: p.product.price
                })) || []} itemTemplate={itemTemplate} header="Products"></OrderList>

                <Button onClick={()=>clearBasket()} >סיום ותשלום</Button>
                <Button  onClick={() =>setVisible(false)} > חזרה לסל</Button>
            </Dialog>


        </>
    );

};