import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Col, Container, Row, Spinner, Alert, NavDropdown ,Card } from 'react-bootstrap';
import { useLoginMutation } from '../../redux/feature/api/authApi';
import Cookies from 'universal-cookie';
import './Login.css';
import { toast } from 'react-toastify';
import { Fade } from 'react-awesome-reveal';


const Login = ({ setIsLoggedIn }) => {
    const [login, { isLoading }] = useLoginMutation();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState(null);
    const [showOptions, setShowOptions] = useState(false);
    const cookies = new Cookies();
    const navigate = useNavigate();
    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await login({ email, password }).unwrap();
         
            if (response?.token && response?.user) {
                cookies.set('token', response.token, { path: '/' });
                cookies.set('type',response.user.type , { path: '/' });//response.user.type
                setIsLoggedIn(true);
                          toast.success('تم تسجيل الدخول بنجاح');

                navigate("/");
            }
                    } catch (err) {
                      console.error('خطأ أثناء التسجيل:', err);
                      toast.error(err?.data?.message || 'حدث خطأ أثناء التسجيل. حاول لاحقاً.');
                    }
           
         
        }
    

    return (
        <Container>
            
                <Row className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh",paddingTop:'200px' }}>
                <Fade
                style={{ margin: "auto" }}
                delay={300}
                direction="up"
                triggerOnce={true}
                cascade
                >
                    <Col sm="6" lg="6" className="logn my-4 d-flex flex-column align-items-center m-auto ">
                        <label className="mx-auto title-login">تسجيل دخول</label>
                        <form onSubmit={handleLogin} className="w-100">
                            <input
                                value={email}
                                placeholder="الايميل..."
                                type="email"
                                className="user-input my-3 pe-2 w-100"
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <input
                                value={password}
                                placeholder="كلمة السر..."
                                type="password"
                                className="user-input my-3 pe-2 w-100"
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button type='submit' className="btn-submit mx-auto mt-4 w-50" disabled={isLoading}>
                                {isLoading ? <Spinner animation="border" size="sm" /> : 'دخول '}
                            </button>

                             


                        </form>
                        {errorMessage && <Alert variant='danger' className="mt-3">{errorMessage}</Alert>}


                        <label className="mx-auto my-4 d-flex flex-column align-items-center">
                            <label className="mx-auto my-4">
                              لاتمتلك حساب ؟ 
                               <span   
                                onClick={() => setShowOptions(!showOptions)} 
                                className="text-danger">إنشاء حساب</span>
                            </label>
                          

                            {/* خيارات التسجيل */}
                            {showOptions && (
                                <Fade cascade damping={0.2} triggerOnce direction="up">
                                <div className="d-flex gap-4 flex-wrap justify-content-center mt-2">
                                    <Link to="/registerPha" style={{ textDecoration: "none" }}>
                                    <div className="p-3 shadow-sm rounded text-center option-card">
                                        {/* <h6 className="text-danger fw-bold">صيدلي</h6> */}
                                        <small className="text-muted">إنشاء حساب صيدلي</small>
                                    </div>
                                    </Link>

                                    <Link to="/registerUser" style={{ textDecoration: "none" }}>
                                    <div className="p-3 shadow-sm rounded text-center option-card">
                                        {/* <h6 className="text-primary fw-bold">مستخدم</h6> */}
                                        <small className="text-muted">إنشاء حساب مستخدم</small>
                                    </div>
                                    </Link>
                                </div>
                                </Fade>
                            )}
                            </label>


                    </Col>
                    </Fade>
                </Row>
          
        </Container>
    );
}

export default Login;
