import React, { useState } from 'react';
import {
  useGetFromCartQuery,
  useRemoveFromCartMutation,
} from '../../redux/feature/api/Api';
import { Container, Table, Alert, Spinner } from 'react-bootstrap';
import { MdDelete } from 'react-icons/md';
import './Cart.css';
import defaultImg from '../../assets/pro12.png';
import Cookies from 'universal-cookie';

const Cart = () => {
  const { data: carts, isLoading, isError, error, refetch } = useGetFromCartQuery(); // ✅ أخذنا refetch
  const [removeFromCart, { isLoading: isRemoving }] = useRemoveFromCartMutation();

  const [alert, setAlert] = useState({ show: false, message: '', variant: '' });
  const cookies = new Cookies();
  const token = cookies.get("token");
  const handleDelete = async (itemId) => {
    try {
      const res = await removeFromCart(itemId);
      console.log(res,'res del');
      
      if (res?.error) {
        setAlert({
          show: true,
          message: 'حدث خطأ أثناء حذف المنتج من السلة.',
          variant: 'danger',
        });
      } else {
        setAlert({
          show: true,
          message: 'تم حذف المنتج من السلة بنجاح.',
          variant: 'success',
        });
        // ✅ إعادة جلب بيانات السلة
        refetch();
      }
    } catch {
      setAlert({
        show: true,
        message: 'فشل الطلب، حاول مرة أخرى.',
        variant: 'danger',
      });
    }

    setTimeout(() => {
      setAlert({ show: false, message: '', variant: '' });
    }, 3000);
  };
    // ✅ إذا ما في توكن
    if (!token) {
      return (
       <div style={{minHeight:'100vh'}}>
         <Alert variant="warning" className="text-center w-50 mx-auto" style={{marginTop:'280px' }}>
          يلزم تسجيل الدخول لعرض السلة
        </Alert>
       </div>
      );
    }

  if (isLoading) {
    return (
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <Alert variant="info" className="text-center">
          <Spinner animation="border" size="sm" className="me-2" />
          جاري تحميل السلة...
        </Alert>
      </Container>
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
    <Container>
      <div style={{ minHeight: '100vh', paddingTop: '173px' }}>
        <h2 className="title-text mb-4">سلة منتجاتي</h2>

        {alert.show && (
          <Alert variant={alert.variant} className="text-center">
            {alert.message}
          </Alert>
        )}

        {carts?.items?.length > 0 ? (
          <Table hover responsive bordered className="table-fav text-center align-middle">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>اسم الدواء</th>
                <th>الكمية</th>
                <th>تعديلات</th>
              </tr>
            </thead>
            <tbody>
              {carts.items.map((item, index) => (
                <tr key={item._id || index}>
                  <td>
                    <img
                      src={item.image || defaultImg}
                      className="img-cart"
                      alt="product"
                    />
                  </td>
                  <td>{item.productName || 'Unnamed'}</td>
                  <td>{item.quantity || 1}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="btn btn-outline-danger btn-sm"
                      disabled={isRemoving}
                    >
                      <MdDelete size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <Alert variant="warning" className="text-center py-4">
            السلة فارغة
          </Alert>
        )}
      </div>
    </Container>
  );
};

export default Cart;
