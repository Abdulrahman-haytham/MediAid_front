import React, { useEffect, useState } from 'react';
import img from '../../../assets/login.jpg';
import Cookies from 'universal-cookie';
import { Link, useNavigate } from 'react-router-dom';
import { CiLogin } from 'react-icons/ci';
import { FaCapsules, FaClipboardList, FaFileMedical, FaPlusCircle } from "react-icons/fa";
import { useGetDetailMeQuery, useLogoutMutation } from '../../../redux/feature/api/authApi';
import { Nav, Form } from 'react-bootstrap';
import './SideBar.css';
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useGetDataQuery } from '../../../redux/feature/api/Api';

const SideBar = () => {
    const navigate = useNavigate();
    const cookies = new Cookies();

    const token = cookies.get('token');
    const userType = cookies.get('type');
    const userName = cookies.get('name');
    const [isHasPharmacy, setIsHasPharmacy] = useState(false);

    const { data, error } = useGetDetailMeQuery({ skip: !token });
    const [logout, { isLoading }] = useLogoutMutation();
    const { pharmacy } = useGetDataQuery('pharmacies//checkUserHasPharmacy');

    useEffect(() => {
        const getdata = async () => {
            const res = await axios.get('https://midiaid.onrender.com/api/pharmacies//checkUserHasPharmacy',
                {
                    headers: {
                        'Authorization': `Bearer ${cookies.get('token')}`
                    }
                }
            )
            console.log('checkUserHasPharmacy', res);
        }
        getdata()
    }, [])

    const clearAuthCookies = () => {
        cookies.remove('token', { path: '/' });
        cookies.remove('name', { path: '/' });
        cookies.remove('type', { path: '/' });
    };

    useEffect(() => {
        if (pharmacy) {
            setIsHasPharmacy(pharmacy?.data?.hasPharmacy);
        }
    }, [pharmacy]);

    useEffect(() => {
        if (data?.firstName && !userName) {
            cookies.set('name', data.firstName, { path: '/', secure: true, sameSite: 'Strict' });
        }
    }, [data, userName]);

    useEffect(() => {
        if (error?.status === 401) {
            clearAuthCookies();
            navigate('/');
        }
    }, [error, navigate]);

    const handleLogout = async () => {
        try {
            await logout().unwrap();
            clearAuthCookies();
            toast.success('تم تسجيل الخروج بنجاح!');
            setTimeout(() => window.location.reload(), 2000);
            navigate('/')
        } catch (err) {
            toast.error('فشل في تسجيل الخروج، حاول مرة أخرى.');
            console.error('Logout failed:', err);
        }
    };

    return (
        <div className='sid' style={{ minHeight: '85vh' }}>
            <div className='text-center'>
                <img src={img} alt="صورة المستخدم" className='side-img' />
                <h5 className='mt-2'>
                    مرحباً، {userName || data?.firstName || ''} 👋
                </h5>
            </div>

            <Nav className='flex-column mt-3'>

                {userType === 'pharmacist' && (
                    <Nav.Item className='side-item'>
                        <FaCapsules />
                        <Nav.Link as={Link} to={`${isHasPharmacy ? '/create-pharmacy' : '/my-pharmacy'}`} className='nav-item'>
                            الصيدلية
                        </Nav.Link>
                    </Nav.Item>
                )}

                <Nav.Item className='side-item'>
                    <FaClipboardList />
                    <Nav.Link as={Link} to='/orders' className='nav-item'>
                        الطلبات
                    </Nav.Link>
                </Nav.Item>

                <Nav.Item className='side-item'>
                    <FaFileMedical />
                    <Nav.Link as={Link} to='/orders-pharmacy' className='nav-item'>
                        طلبات الصيدلية
                    </Nav.Link>
                </Nav.Item>

                {userType === 'pharmacist' && (
                    <Nav.Item className='side-item'>
                        <FaPlusCircle />
                        <Nav.Link as={Link} to='/add-medicine' className='nav-item'>
                            إضافة دواء
                        </Nav.Link>
                    </Nav.Item>
                )}

                <Nav.Item className='side-item'>
                    <button
                        className='btn w-100 border-0 logout-btn'
                        onClick={handleLogout}
                        disabled={isLoading}
                    >
                        {isLoading ? 'جاري تسجيل الخروج...' : 'تسجيل الخروج'} <CiLogin className='fs-5' />
                    </button>
                </Nav.Item>
            </Nav>

            <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
        </div>
    );
};

export default SideBar;
