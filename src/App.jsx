import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-loading-skeleton/dist/skeleton.css';
// slick caresoul
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import NavBar from './Component/Utility/Navbar/NavBar';
import HomePage from './Pages/Home/HomePage';
import Footer from './Component/Utility/Footer/Footer';
import RegisterUser from './Pages/Auth/RegisterUser';
import RegisterPha from './Pages/Auth/RegisterPha';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from './Pages/Auth/Login';
import Verify from './Pages/Auth/Verify';
import ModalEmail from './Pages/Auth/ModalEmail';
import SideBar from './Component/Utility/SideBar/SideBar';
import Favourite from './Component/Favourite/Favourite';
import Cart from './Component/Cart/Cart';
import Orders from './Component/Orders/Orders';
import MedicineDetail from './Component/Medicines/MedicineDetail';
import Cookies from 'universal-cookie';
import { useEffect, useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import KafouPost from './Component/KafouPost/KafouPost';
import Map from './Component/Map/Map';
import Loader from './Component/Loader/Loader';
import AddMedicine from './Component/AddMedicine/AddMedicine';
import MyPharmacy from './Component/Pharmacy/MyPharmacy';
import CreatePharmacy from './Component/Pharmacy/CreatePharmacy';
import PharmacistOrder from './Component/PharmacistOrder/PharmacistOrder';
import PharmacyDetails from './Component/AllPharmacist/PharmacyDetails';
import AllProducts from './Component/AllProducts/AllProducts';
import ProductCategory from './Component/AllProducts/ProductCategory';
import ProductContainCards from './Component/AllProducts/ProductContainCards';
import axios from 'axios';
import MedicineDetailPhNearby from './Component/Medicines/MedicineDetailPhNearby';

function App() {
  const cookies = new Cookies();
  const [isLoggedIn, setIsLoggedIn] = useState(cookies.get("token"));
  const [position, setPosition] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setIsLoggedIn(cookies.get("token"));
  }, [cookies.get("token")]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);
 useEffect(() => {
  const a =async () => {
    const res = await axios.get("https://midiaid.onrender.com/api/products/products")
    console.log("res app",res); 
  }
  a()
 },[])
  return (
    <>
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar />
      <BrowserRouter>
       
        {loading && <Loader />}

       
        {!loading && (
          <>
            <NavBar isLoggedIn={isLoggedIn} />
            <Routes>
              <Route path='/' element={<HomePage />} />
              <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
              <Route path='verify' element={<Verify />} />
              <Route path='registerUser' element={<RegisterUser />} />
              <Route path='modalEmail' element={<ModalEmail />} />
              <Route path='registerPha' element={<RegisterPha />} />
              <Route path='favourite' element={<Favourite />} />
              <Route path='cart' element={<Cart />} />
              <Route path='orders' element={<Orders />} />
              <Route path='kafuo' element={<KafouPost />} />
              <Route path='add-medicine' element={<AddMedicine />} />
              <Route path='create-pharmacy' element={<CreatePharmacy />} />
              <Route path='my-pharmacy' element={<MyPharmacy />} />
              <Route path='orders-pharmacy' element={<PharmacistOrder />} />
              <Route path='map' element={<Map position={position} setPosition={setPosition} />} />
              <Route path='products/products/:productId' element={<MedicineDetail />} />
              <Route path='products' element={<AllProducts />} />
              <Route path='products/search' element={<ProductContainCards />} />
              {/* <Route path='products/search' element={<MedicineDetailPhNearby />} /> */}
              <Route path='/pharmacies/getPharmacyMedicines/:id' element={<PharmacyDetails />} />
              <Route path='/categories/getProductsByCategory/:catId' element={<ProductCategory />} />
            </Routes>
            <Footer />
          </>
        )}
      </BrowserRouter>
    </>
  );
}

export default App;
