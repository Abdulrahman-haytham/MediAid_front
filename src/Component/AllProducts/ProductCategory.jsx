import React from 'react';
import { useParams } from 'react-router-dom';
import { useGetDataQuery } from '../../redux/feature/api/Api';
import Medicine from '../Medicines/Medicine';
import { Col, Row, Spinner, Alert } from 'react-bootstrap';
import { Fade } from 'react-awesome-reveal';

const ProductCategory = () => {
  const { catId } = useParams();

  const {
    data = [],
    isLoading,
    isError,
    error
  } = useGetDataQuery(catId ? `categories/getProductsByCategory/${catId}` : null);

  if (isLoading) {
    return (
      <div className="text-center" style={{ paddingTop: '290px',height:'100vh' }}>
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  if (isError) {
    return (
      <Alert variant="danger" className="text-center" style={{ paddingTop: '190px' }}>
        حدث خطأ أثناء جلب البيانات: {error?.message || 'غير معروف'}
      </Alert>
    );
  }

  return (
    <Row className="d-flex gy-3 mx-auto" style={{ minHeight: '100vh', paddingTop: '190px' }}>
      {Array.isArray(data) && data.length > 0 ? (
        data.map((medicine, index) => (
          <Col key={medicine.id || index} lg={3} md={4} sm={6} xs={10}>
            <Fade
              style={{ margin: 'auto' }}
              delay={300}
              direction="up"
              triggerOnce
              cascade
            >
              <Medicine medicine={medicine} pharmacyId={medicine.pharmacyId || ''} />
            </Fade>
          </Col>
        ))
      ) : (
        <span className="text-center">لا يوجد منتجات لعرضها</span>
      )}
    </Row>
  );
};

export default ProductCategory;
