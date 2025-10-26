import './App.css';
import { Login } from "../src/features/user/userCommponents/Login";
import { Register } from './features/user/userCommponents/Register';
import { GetAllProduct } from './features/products/productCommponents/getAllProduct'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./navigition/Layout";
import { GetAllBasket } from './features/basket/basketCommponent/GetAllBasket';
import { UpdateProduct } from './features/products/productCommponents/UpdateProduct';
import { AddProduct } from './features/products/productCommponents/AddProduct';
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import './flags.css';
import { AddToBasket } from './features/basket/basketCommponent/AddToBasket';
import{HomePage} from "./features/products/productCommponents/Home"
import{GetOneProduct} from "./features/products/productCommponents/GetOneProduct"

function App() {
  return (
    <div className="App">
        <Router>
          <Routes>
            <Route path="/" element={<Layout/>}>
            <Route  path='/GetAllProducts' element={<GetAllProduct></GetAllProduct>}></Route>
            <Route path='/Register' element={<Register></Register>}></Route>
            <Route path='/Login' element={<Login></Login>}></Route>
            <Route path='/getAllBsket' element={<GetAllBasket></GetAllBasket>}></Route>
            <Route path='/UpdateProduct/:id' element={<UpdateProduct></UpdateProduct>}></Route>
            <Route path='/addProduct' element={<AddProduct></AddProduct>}></Route>
            <Route path='/AddToBasket' element={<AddToBasket></AddToBasket>}></Route>
            <Route index path='/' element={<HomePage></HomePage>}></Route>
             <Route  path='/GetOneProduct/:id' element={<GetOneProduct></GetOneProduct>}></Route>
            </Route>
          </Routes>
        </Router>
      
    </div>
  );
}

export default App;
