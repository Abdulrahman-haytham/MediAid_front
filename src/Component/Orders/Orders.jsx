import React, { useEffect, useState, useCallback } from 'react';
import { Button, Form, Modal, Table, Alert, Dropdown, DropdownButton } from 'react-bootstrap';
import './Orders.css';
import { useAddDataMutation, useGetDataQuery } from '../../redux/feature/api/Api';
import { toast } from 'react-toastify';
import Cookies from 'universal-cookie';

const Orders = () => {
  const [show, setShow] = useState(false);
  const [orderDetails, setOrderDetails] = useState({
    pharmacyName: '',
    orderType: '',
    deliveryAddress: '',
  });
  const [errorMessage, setErrorMessage] = useState('');

  const { data: orders = [] } = useGetDataQuery('orders/my-orders');
  const { data: pharmaciesData } = useGetDataQuery('pharmacies/getPharmacyNamefromcart');
  const [addData] = useAddDataMutation();
  const cookies = new Cookies();

  const handleClose = useCallback(() => {
    setShow(false);
    setErrorMessage('');
    resetForm();
  }, []);

  const handleShow = useCallback(() => setShow(true), []);

  const resetForm = useCallback(() => {
    setOrderDetails({
      pharmacyName: '',
      orderType: '',
      deliveryAddress: '',
    });
  }, []);

  const handleInputChange = useCallback((field, value) => {
    setOrderDetails(prev => ({ ...prev, [field]: value }));
  }, []);

  const createOrder = async () => {
    if (
      !orderDetails.pharmacyName ||
      !orderDetails.orderType ||
      (orderDetails.orderType === 'delivery' && !orderDetails.deliveryAddress)
    ) {
      setErrorMessage('يرجى تعبئة جميع الحقول المطلوبة.');
      return;
    }

    try {
      const response = await addData({ url: 'orders/create', body: orderDetails }).unwrap();
      toast.success(response?.message || 'تم إضافة الطلب بنجاح');
      handleClose();
    } catch (error) {
      console.error('Create order error:', error);
      setErrorMessage(error?.data?.error || 'فشل في إضافة الطلب، حاول مجددًا.');
    }
  };

  useEffect(() => {
    pharmaciesData && console.log(pharmaciesData, 'Pharmacies Data');
  }, [pharmaciesData]);

  return (
    <div className='text-center px-2' style={{ minHeight: '100vh', paddingTop: '170px' }}>
      <button className='btn-modal my-5 p-2' onClick={handleShow}>
        + إضافة طلب
      </button>

      {orders?.length > 0 ? (
        <Table striped bordered hover variant="light">
          <thead>
            <tr>
              <th>#</th>
              <th>الصيدلية</th>
              <th>نوع الطلب</th>
              <th>الحالة</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={order.id || index}>
                <td>{index + 1}</td>
                <td>{order.pharmacyName}</td>
                <td>{order.orderType === 'delivery' ? 'توصيل' : 'حجز'}</td>
                <td>{order.status}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <div className="text-muted mt-4 fs-5">لا توجد طلبات حالياً.</div>
      )}

      {/* Modal لإضافة طلب */}
      <Modal size="md" centered show={show} onHide={handleClose}>
        <Modal.Header>
          <Modal.Title>إضافة طلب جديد</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

          <Form>
            {/* اختيار اسم الصيدلية */}
            <DropdownButton
              title={orderDetails.pharmacyName || "اختر اسم الصيدلية"}
              onSelect={(value) => handleInputChange('pharmacyName', value)}
              variant='light'
              className="my-2 drop-down-order"
            >
              {pharmaciesData?.pharmacies?.length > 0 ? (
                pharmaciesData.pharmacies.map((name, i) => (
                  <Dropdown.Item eventKey={name} key={i}>
                    {name}
                  </Dropdown.Item>
                ))
              ) : (
                <Dropdown.Item disabled>لا توجد صيدليات متاحة</Dropdown.Item>
              )}
            </DropdownButton>

            {/* اختيار نوع الطلب */}
            <DropdownButton
              title={orderDetails.orderType || "اختر نوع الطلب"}
              onSelect={(value) => handleInputChange('orderType', value)}
              variant='light'
              className="my-2 drop-down-order"
            >
              <Dropdown.Item eventKey="delivery">توصيل</Dropdown.Item>
              <Dropdown.Item eventKey="reservation">حجز</Dropdown.Item>
            </DropdownButton>

            {/* عنوان التوصيل في حالة التوصيل */}
            {orderDetails.orderType === 'delivery' && (
              <Form.Control
                type="text"
                placeholder="أدخل عنوان التوصيل"
                value={orderDetails.deliveryAddress}
                className="my-2"
                onChange={e => handleInputChange('deliveryAddress', e.target.value)}
              />
            )}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant='secondary' onClick={handleClose}>إلغاء</Button>
          <button className='btn-modal' onClick={createOrder}>إضافة</button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Orders;
