import React, { useEffect, useState } from 'react';
import { useGetFromFavQuery, useToggleFavouriteMutation } from '../../redux/feature/api/Api';
import { Container, Table, Alert, Spinner } from 'react-bootstrap';
import { MdDelete } from 'react-icons/md';
import defaultImg from '../../assets/pro12.png';
import './Favourite.css';
import Cookies from 'universal-cookie';

const Favourite = () => {
  const [medFav, setMedFav] = useState([]);
  const cookies = new Cookies();
  const token = cookies.get("token");

  const { data, isLoading, isError, error } = useGetFromFavQuery(undefined, {
    skip: !token,
  });
  const [removeFromFav, { isLoading: isRemoving }] = useToggleFavouriteMutation();

  useEffect(() => {
    if (data?.favorites) {
      setMedFav(data.favorites);
    }
  }, [data]);

  const handleDelete = async (id) => {
    try {
      await removeFromFav(id);
      setMedFav(prev => prev.filter(item => item._id !== id));
    } catch (error) {
      console.error('فشل في إزالة العنصر من المفضلة', error);
    }
  };

  // ✅ إذا ما في توكن
  if (!token) {
    return (
     <div style={{minHeight:'100vh'}}>
       <Alert variant="warning" className="text-center w-50  mx-auto" style={{ marginTop:'280px' }}>
        يلزم تسجيل الدخول لعرض المفضلة
      </Alert>
     </div>
    );
  }

  if (isLoading) {
    return (
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <Alert variant="info" className="text-center">
          <Spinner animation="border" size="sm" className="me-2" />
          جار تحميل المفضلة...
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
    <Container style={{ paddingTop: '173px', minHeight: '100vh' }}>
      <h2 className="fav-text mb-4 text-center">المفضلة</h2>
      {medFav.length > 0 ? (
        <Table hover responsive bordered className="table-fav text-center align-middle">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>اسم الدواء</th>
              <th>إجراء</th>
            </tr>
          </thead>
          <tbody>
            {medFav.map((item, index) => (
              <tr key={item._id || index}>
                <td>
                  <img
                    src={item.image || defaultImg}
                    alt={item.name || 'Unnamed'}
                    className="img-fav"
                  />
                </td>
                <td>{item.name || 'Unnamed'}</td>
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
        <Alert variant="secondary" className="text-center py-4">
          المفضلة فارغة
        </Alert>
      )}
    </Container>
  );
};

export default Favourite;
