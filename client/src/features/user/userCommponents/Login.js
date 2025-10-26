import { useEffect, useState } from "react"
import { useLoginMutation } from "../UserApiSlice"
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux"
import { setToken } from "../UserSlice"
import React from 'react';
import { Divider } from 'primereact/divider';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
export const Login = () => {
    const [login, { isError, isSuccess, error, data }] = useLoginMutation();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [formData, setFormData] = useState({
        username: '',
        password: ''
    })

    useEffect(() => {
        if (isSuccess) {

            dispatch(setToken(data))
     
            if (localStorage.getItem("roles") === "Admin") {
                navigate("/GetAllProducts");
            }
            else
                navigate("/AddToBasket")
        }


        if (isError) {
            alert(JSON.stringify(error))
            navigate("/Register");

        }

    }, [isSuccess, isError])
    const handleSubmit = (e) => {
        e.preventDefault();
        login(formData);

    }
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value
        })
    }
    const onSingUp = () => {
        navigate("/Register")
    }

    return (
        <>
            <div className="card_1">
                <div className="flex flex-column md:flex-row">
                    <div className="w-full md:w-5 flex flex-column align-items-center justify-content-center gap-3 py-5">
                        <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                            <label className="w-6rem">Username</label>
                            <InputText onChange={(e) => handleChange(e)} value={formData.username} name="username" id="username" type="text" className="w-12rem" />
                        </div>
                        <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                            <label className="w-6rem">Password</label>
                            <InputText onChange={(e) => handleChange(e)} value={formData.password} name="password" id="password" type="password" className="w-12rem" />
                        </div>
                        <Button onClick={(e) => handleSubmit(e)} label="Login" icon="pi pi-user" className="w-10rem mx-auto"></Button>
                    </div>

                    <div className="w-full md:w-2">
                        <Divider layout="vertical" className="hidden md:flex">
                            <b>OR</b>
                        </Divider>
                        <Divider layout="horizontal" className="flex md:hidden" align="center">
                            <b>OR</b>
                        </Divider>
                    </div>
                    <div className="w-full md:w-5 flex align-items-center justify-content-center py-5">
                        <Button onClick={() => onSingUp()} label="Sign Up" icon="pi pi-user-plus" severity="success" className="w-10rem" ></Button>
                    </div>
                </div>
            </div>
            <footer className="bg-gray-200 ">
                 {/* <img src="/images/logo.png"> </img> */}
                <p>© 2025 כל הזכויות שמורות</p>
               
            </footer>
        </>
    )

}
