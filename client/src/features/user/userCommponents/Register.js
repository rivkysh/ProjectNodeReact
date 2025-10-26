
import { useEffect, useState } from "react"
import { useRegisterMutation } from "../UserApiSlice"
import { useNavigate } from "react-router-dom";
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
export const Register = () => {
    const [register, { isError, isSuccess, error, data }] = useRegisterMutation();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: '',
        password: '',
        name: '',
        email: '',
        phone: ''
    })


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        })
    }

    useEffect(() => {
        if (isSuccess) {
            alert("Form Data: " + JSON.stringify(formData))
            navigate("/Login");
            setFormData({
                username: '',
                password: '',
                name: '',
                email: '',
                phone: ''
            });
        }
    }, [isSuccess])

    const handleSubmit = (e) => {
        { isError && JSON.stringify(error) }
        e.preventDefault();
        register(formData)

    }
    return (
        <div className="card_1">
            <div className="flex flex-column md:flex-row">
                 <h1 >Register</h1>
                <div className="w-full md:w-5 flex flex-column align-items-center justify-content-center gap-3 py-5">
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        </div>
                        <label className="w-6rem">Username</label>
                        <InputText onChange={(e) => handleChange(e)} value={formData.username} name="username" id="username" type="text" className="w-12rem" />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">name</label>
                        <InputText onChange={(e) => handleChange(e)} value={formData.name} name="name" id="name" type="text" className="w-12rem" />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Password</label>
                        <InputText onChange={(e) => handleChange(e)} value={formData.password} name="password" id="password" type="password" className="w-12rem" />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">email</label>
                        <InputText onChange={(e) => handleChange(e)} value={formData.email} name="email" id="email" type="email" className="w-12rem" />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">phone</label>
                        <InputText onChange={(e) => handleChange(e)} value={formData.phone} name="phone" id="phone" type="Number" className="w-12rem" />
                    </div>

                    <Button onClick={(e) => handleSubmit(e)} label="Register" icon="pi pi-user" className="w-10rem mx-auto"></Button>
                </div>
            </div>
        </div>
    )
    
}