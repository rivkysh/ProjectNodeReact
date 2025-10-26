import { useGetOneProductQuery } from "../productApiSlice";
import { useParams } from "react-router"
import { Image } from "primereact/image";
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Panel } from 'primereact/panel';
import { Rating } from 'primereact/rating';
import { useAddToBasketMutation } from "../../basket/BasketApiSlice"
import { useEffect } from "react";
export const GetOneProduct = () => {
    const { id } = useParams();
    const [addB, { isSuccess, error, }] = useAddToBasketMutation();
    const { data: product, isError, isLoading } = useGetOneProductQuery(id); // שלחי את ה-id לקריאה
    
    useEffect(() => {
        if(isSuccess){
            alert("המוצר נוסף בהצלחה לסל הקניות🛒")
        }
    }, [isSuccess]);

    const addTobasket = (id) => {
        const t = localStorage.getItem("token")
        addB({ id, t })
    }
    if (!product) return <p>טוען מוצר...</p>;

    
    return (
        <>
            <div className="product-container">
                <img src={`/images/${product.imageUrl}`} alt={product.name} className="product-image" />
                <div className="product-details">
                    <h2>{product.name}</h2>
                    <p><strong>קטגוריה:</strong> {product.category}</p>
                    <p><strong>תיאור:</strong> {product.description}</p>
                    <p><strong>מחיר:</strong> ${product.price}</p>
                    <p><Rating value={product.rating} readOnly cancel={false} /></p>
                    <button onClick={() => addTobasket(product._id)} className="add-button">הוסף לסל</button>
                </div>
            </div>
        </>
    );


    //  
};