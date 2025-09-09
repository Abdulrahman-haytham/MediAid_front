import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Cookies from 'universal-cookie';
import { Col, Container, Row } from 'react-bootstrap';
import { Fade } from 'react-awesome-reveal';
import { imgApi, useUploadImgMutation } from '../../redux/feature/api/uploadImage/uploadImage';
import { useAddDataMutation, useGetDataQuery } from '../../redux/feature/api/Api';
import './AddMedicine.css'
const AddMedicine = () => {
  const cookies = new Cookies();
  const token = cookies.get('token');

  const [uploadImage] = useUploadImgMutation();
  const [addMedicine] = useAddDataMutation();
  const { data: categores, isLoading } = useGetDataQuery('categories/all');

  const [image, setImage] = useState('');
  const [categoriesList, setCategoriesList] = useState([]);
  const [url, setUrl] = useState('');

  const [newMedicine, setNewMedicine] = useState({
    name: '',
    description: '',
    type: '',
    categoryName: '',
    sub_category: '',
    brand: '',
    manufacturer: '',
    imageUrl: '',
    price: 0,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewMedicine((prevMedicine) => ({
      ...prevMedicine,
      [name]: value,
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await uploadImage(formData).unwrap();
      console.log(res);
      
      setUrl(res?.data);
    } catch (error) {
      toast.error('فشل في رفع الصورة');
      console.log(error);
      
    }
  };

  const handleAddMedicine = async () => {
  
    
    try {
      const res = await addMedicine({
        url: 'pharmacies/create-product',
        method: 'POST',
        body: {
          ...newMedicine,
          imageUrl: url,
        },
      });

      if (res) {
        console.log(imageUrl);
        toast.success('تمت إضافة الدواء بنجاح');
        console.log(res);
        
      }
    } catch (error) {
      
      toast.error('حدث خطأ أثناء إضافة الدواء');
    }
  };

  useEffect(() => {
    if (categores?.categories) {
      setCategoriesList(categores?.categories);
    }
  }, [categores]);

  return (
    <Container>
      <Fade delay={300} direction="up" triggerOnce cascade>
        <Row
          className="d-flex justify-content-center align-items-center mx-1"
          style={{ minHeight: '100vh', paddingTop: '180px' }}
        >
          <Col xs={12} md={10} lg={8} className="logn p-4 rounded shadow-sm">
            <label className="mx-auto d-block fs-3 mb-4 text-center">إضافة دواء جديد</label>

            <form className="w-100">
              <Row className="g-3 label-color">
                <Col xs={12} md={6}>
                  <label htmlFor="name" >اسم الدواء</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={newMedicine.name}
                    onChange={handleInputChange}
                    className="form-control"
                  />
                </Col>

                <Col xs={12} md={6}>
                  <label htmlFor="description">وصف الدواء</label>
                  <input
                    id="description"
                    type="text"
                    name="description"
                    value={newMedicine.description}
                    onChange={handleInputChange}
                    className="form-control"
                  />
                </Col>

                <Col xs={12} md={6}>
                  <label htmlFor="type">نوع الدواء</label>
                  <input
                    id="type"
                    type="text"
                    name="type"
                    value={newMedicine.type}
                    onChange={handleInputChange}
                    className="form-control"
                  />
                </Col>

                <Col xs={12} md={6}>
                  <label htmlFor="categoryName">الفئة</label>
                  <select
                    id="categoryName"
                    name="categoryName"
                    value={newMedicine.categoryName}
                    onChange={handleInputChange}
                    className="form-control"
                  >
                    <option value="">اختر الفئة</option>
                    {categoriesList.map((cat) => (
                      <option key={cat._id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </Col>

                <Col xs={12} md={6}>
                  <label htmlFor="sub_category">الفئة الفرعية</label>
                  <input
                    id="sub_category"
                    type="text"
                    name="sub_category"
                    value={newMedicine.sub_category}
                    onChange={handleInputChange}
                    className="form-control"
                  />
                </Col>

                <Col xs={12} md={6}>
                  <label htmlFor="brand">علامة الدواء</label>
                  <input
                    id="brand"
                    type="text"
                    name="brand"
                    value={newMedicine.brand}
                    onChange={handleInputChange}
                    className="form-control"
                  />
                </Col>

                <Col xs={12} md={6}>
                  <label htmlFor="manufacturer">الشركة المصنعة</label>
                  <input
                    id="manufacturer"
                    type="text"
                    name="manufacturer"
                    value={newMedicine.manufacturer}
                    onChange={handleInputChange}
                    className="form-control"
                  />
                </Col>

                <Col xs={12} md={6}>
                  <label htmlFor="price">سعر الدواء</label>
                  <input
                    id="price"
                    type="number"
                    name="price"
                    value={newMedicine.price}
                    onChange={handleInputChange}
                    className="form-control"
                    min={0}
                  />
                </Col>

                <Col xs={12}>
                  <label htmlFor="medicineImage" >صورة الدواء</label>
                  <input
                    id="medicineImage"
                    type="file"
                    accept="image/*"
                    className="form-control"
                    onChange={handleImageUpload}
                    required
                  />
                </Col>

                <Col xs={12} className="text-center mt-4">
                  <button
                    type="button"
                    className="btn-submit px-4"
                    onClick={handleAddMedicine}
                  >
                    إضافة الدواء
                  </button>
                </Col>
              </Row>
            </form>

          </Col>
        </Row>
      </Fade>
    </Container>
  );
};

export default AddMedicine;

