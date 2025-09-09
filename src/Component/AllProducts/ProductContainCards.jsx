import React, { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useGetSearchByLocationQuery } from '../../redux/feature/api/Api';
import Cookies from 'universal-cookie';
import { Col, Container, Row, Alert, Spinner } from 'react-bootstrap';
import Skeleton from 'react-loading-skeleton';
import CardMedSearch from './CardMedSearch';

const ProductContainCards = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const query = params.get('query') || '';
  const [data, setData] = useState([]);
  const cookie = new Cookies();
  const token = cookie.get('token');
  const [showSlider, setShowSlider] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const {
    data: guestData,
    error: guestError,
    isLoading: guestLoading,
    isError,
  } = useGetSearchByLocationQuery(query);

  // ✅ تعديل لتوافق مع شكل البيانات الجديد (product كائن مش Array)
  useMemo(() => {
    if (guestData?.product) {
      if (Array.isArray(guestData.product)) {
        setData(guestData.product);
      } else {
        setData([guestData.product]);
      }
    }
  }, [guestData]);

  useEffect(() => {
    console.log("Guest Data:", guestData);
  }, [guestData]);

  

  // ✅ أثناء التحميل
  if (guestLoading) {
    return (
      <Container
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: '100vh' }}
      >
        <Alert variant="info" className="text-center">
          <Spinner animation="border" size="sm" className="me-2" />
          جار تحميل المنتجات...
        </Alert>
      </Container>
    );
  }

  // ✅ خطأ في الجلب
  if (isError || guestError) {
    return (
     <div style={{minHeight:'100vh'}}>
           <Alert variant="warning" className="text-center w-50  mx-auto" style={{ marginTop:'280px' }}>
                حدث خطأ أثناء جلب البيانات: {guestError?.message || 'غير معروف'}
          </Alert>
      </div>
    );
  }

  // ✅ ما في بيانات
  if (!data.length) {
    return (
      <div style={{ minHeight: '80vh' }}>
        <p className="text-center" style={{ paddingTop: '200px' }}>
          ⚠️ لا توجد معلومات عن المنتج
        </p>
      </div>
    );
  }

  // ✅ عرض البيانات
  return (
    <Container>
      <div className="px-2 my-4" style={{ paddingTop: '200px' }}>
        <Row>
          {data.map((medicine, i) => (
            <Col lg={3} md={4} sm={6} xs={12} key={i} className="mb-4">
              <CardMedSearch product={medicine} />
            </Col>
          ))}
        </Row>
      </div>
    </Container>
  );
};

export default ProductContainCards;
