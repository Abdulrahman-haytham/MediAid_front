import React, { useState, useEffect, useRef } from 'react';
import {
  Button,
  Container,
  Form,
  InputGroup,
  Nav,
  Navbar,
  Offcanvas
} from 'react-bootstrap';
import { BiCart } from "react-icons/bi";
import { MdEmojiPeople, MdFavoriteBorder } from "react-icons/md";
import { IoIosList } from "react-icons/io";
import { LuLogIn } from "react-icons/lu";
import { IoSearch } from "react-icons/io5";
import { Link, useNavigate } from 'react-router-dom';
import Cookies from 'universal-cookie';
import logo from '../../../assets/logo.png';
import SideBar from '../SideBar/SideBar';
import {
  useGetFromCartQuery,
  useGetSearchByNameQuery
} from '../../../redux/feature/api/Api';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import './NavBar.css';

function NavBar({ isLoggedIn }) {
  const cookies = new Cookies();
  const dispatch = useDispatch();
  const type = cookies.get('type');
  const name = cookies.get('name') || 'User';

  const [show, setShow] = useState(false);
  const [numInCart, setNumInCart] = useState(0);
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(isLoggedIn);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const navigate = useNavigate();
  const searchBoxRef = useRef(null);

  const { data: carts } = useGetFromCartQuery();
  const { data } = useGetSearchByNameQuery(searchTerm, {
    skip: !searchTerm.trim()
  });

  // ✅ تحديث حالة تسجيل الدخول
  useEffect(() => {
    setIsUserLoggedIn(isLoggedIn);
  }, [isLoggedIn]);

  // ✅ تحديث عدد العناصر في السلة
  useEffect(() => {
    setNumInCart(carts?.items?.length || 0);
  }, [carts]);

  // ✅ تحديث نتائج البحث لما توصل
  useEffect(() => {
    if (data) {
      setSearchResults(data);
    }
  }, [data]);

  // ✅ إغلاق النتائج عند الضغط خارج مربع البحث
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target)) {
        setSearchResults([]);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmedTerm = searchTerm.trim();

    if (!trimmedTerm) {
      toast.warning("يرجى إدخال كلمة للبحث 🔍");
      return;
    }

    navigate(`products/search/?query=${encodeURIComponent(trimmedTerm)}`);

    // 🟢 تفريغ الحقل والنتائج
    setSearchResults([]);
    setSearchTerm('');
  };

  return (
    <div style={{
      backgroundColor: 'rgb(248, 245, 245)',
      position: 'fixed',
      top: '0',
      right: '0',
      left: '0',
      zIndex: '1030'
    }}>
      <Navbar expand="lg">
        <Container className="d-flex justify-content-between align-items-center">
          <Nav.Link as={Link} to="/">
            <img src={logo} alt="MediAid" className="logo" />
          </Nav.Link>

          <Nav.Link as={Link} to="/kafuo" title='كُن جزءاً من مجتمع المساعدة' className='kafo'>
            كَفو<MdEmojiPeople />
          </Nav.Link>
        </Container>
      </Navbar>

      <Navbar className="search-bg">
        <Container>
          <div className="d-flex justify-content-between align-items-center w-100 mx-2">
            {isUserLoggedIn ? (
              <>
                <i className="fs-3 text-white col-3" onClick={() => setShow(true)} style={{ cursor: "pointer" }}>
                  <IoIosList />
                </i>
                <Offcanvas show={show} onHide={() => setShow(false)} placement="end">
                  <Offcanvas.Header closeButton />
                  <Offcanvas.Body>
                    <SideBar />
                  </Offcanvas.Body>
                </Offcanvas>
              </>
            ) : (
              <div className='d-flex justify-content-center align-items-center text-white col-3'>
                <Nav className="d-flex align-items-center ">
                  <Nav.Link as={Link} to="/login" className="p-0">
                    <div className="d-flex align-items-center text-light">
                      <LuLogIn className="fs-5 " title='تسجيل دخول' />
                      <span className=" me-1 pb-1" style={{fontSize:'12px'}}> تسجيل الدخول </span>
                    </div>
                  </Nav.Link>
                </Nav>
              </div>
            )}

            {/* 🔍 مربع البحث */}
            <div ref={searchBoxRef} className="position-relative flex-grow-1 mx-3">
              <Form onSubmit={handleSearchSubmit}>
                <InputGroup dir='ltr'>
                  <Button type="submit" variant="light">
                    <IoSearch />
                  </Button>
                  <Form.Control
                    dir='rtl'
                    type="search"
                    placeholder="بحث..."
                    aria-label="Search"
                    value={searchTerm}
                    onChange={(e) => {
                      const value = e.target.value;
                      setSearchTerm(value);

                      if (value.trim() === '') {
                        setSearchResults([]); //  إخفاء النتائج إذا الحقل فارغ
                      }
                    }}
                  />
                </InputGroup>
              </Form>

              {/* ✅ عرض النتائج أو "لا توجد نتائج" */}
              {searchTerm && (
                <ul
                  className="search-dropdown list-group position-absolute w-100 shadow-sm rounded"
                  style={{ zIndex: 999, top: '100%', backgroundColor: '#fff' }}
                >
                  {searchResults.length > 0 ? (
                    searchResults.map((product, i) => (
                      <li key={i} className="list-group-item list-hover px-3 py-2">
                        <Link
                          to={`/products/search/?query=${encodeURIComponent(product.name)}`}
                          onClick={() => {
                            setSearchResults([]);
                            setSearchTerm('');
                          }}
                          style={{ color: 'black', textDecoration: 'none' }}
                        >
                          {product.name}
                        </Link>
                      </li>
                    ))
                  ) : (
                    <li className="list-group-item px-3 py-2 text-muted">لا توجد نتائج</li>
                  )}
                </ul>
              )}
            </div>

            <div className="col-2 my-auto icons text-light d-flex justify-content-end align-items-center">
              <Nav.Link as={Link} to="/cart" className="ms-1" title='سلة المشتريات' style={{ position: 'relative' }}>
                <BiCart />
                {numInCart ? <span className='num-in-cart'>{numInCart}</span> : ''}
              </Nav.Link>

              |
              <Nav.Link as={Link} to="/favourite" className="me-1" title='المفضلة'>
                <MdFavoriteBorder />
              </Nav.Link>
            </div>
          </div>
        </Container>
      </Navbar>
    </div>
  );
}

export default NavBar;
