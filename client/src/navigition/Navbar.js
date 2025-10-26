// import {NavLink } from "react-router-dom";
// import '../../src/App.css'
import { Menubar } from 'primereact/menubar';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { clearToken } from '../features/user/UserSlice';
import { InputText } from 'primereact/inputtext';
const Navbar = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const items = [
        {
            label: 'התחבר / הרשם',
            icon: 'pi pi-user',
            command: () => navigate("/Login")

        },
        localStorage.getItem("token") ? {
            label: "התנתק",
            icon: "pi pi-sign-out",
            command: () => {
                dispatch(clearToken())
                window.confirm("האם אתה בטוח שברצונך להתנתק?")
                navigate("/Login")
            }
        } : {},
        localStorage.getItem("roles") === "Admin" && localStorage.getItem("token") ? {
            label: 'מוצרים',
            icon: 'pi pi-cart-plus',
            command: () => navigate("/GetAllProducts")
        } : {},
        localStorage.getItem("roles") === "User" && localStorage.getItem("token") ? {
            label: 'מוצרים',
            icon: 'pi pi-cart-plus',
            command: () => navigate("/AddToBasket")
        } : {},
        localStorage.getItem("token") && localStorage.getItem("roles") === "User" ? {
            label: 'סל',
            icon: 'pi pi-shopping-bag',
            command: () => navigate("/getAllBsket")
        } : {},
    ];
    const start = <img alt="logo" src="images/logo.png" height="60" className="mr-2"></img>;

    const end = (
        <div className="flex align-items-center gap-2">
            <InputText placeholder="Search"type="text" className="w-8rem sm:w-auto " />
        </div>
    );
    return (
        <>
            <div className="card">
                <Menubar model={items} start={start} end={end} />
            </div>
        </>
    )
}
export default Navbar

