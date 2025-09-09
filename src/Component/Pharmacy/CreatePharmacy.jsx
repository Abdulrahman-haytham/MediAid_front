import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Button, Form, Col, Row, Container } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import './Pharmacy.css';
import { useCreateMyParmacyMutation } from '../../redux/feature/api/Api';
import Map from '../Map/Map';

const CreatePharmacy = () => {
  const selectedMedicines = useSelector((state) => state.medicineToPh.form);

  const [createMyPharmacy] = useCreateMyParmacyMutation();

  const [position, setPosition] = useState(null);
  const [showMap, setShowMap] = useState(false);

  const [pharmacyData, setPharmacyData] = useState({
    name: '',
    address: '',
    location: { coordinates: [0, 0] },
    phone: '',
    openingHours: '',
    imageUrl: '',
    description: '',
    services: [],
    socialMedia: { facebook: '', instagram: '' },
    website: '',
    medicines: [],
  });

  useEffect(() => {
    if (selectedMedicines) {
      setPharmacyData((prev) => ({
        ...prev,
        medicines: selectedMedicines,
      }));
    }
  }, [selectedMedicines]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPharmacyData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSocialMediaChange = (e) => {
    const { name, value } = e.target;
    setPharmacyData((prev) => ({
      ...prev,
      socialMedia: { ...prev.socialMedia, [name]: value },
    }));
  };

  const handleLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => {
          const coordinates = [coords.latitude, coords.longitude];
          setPosition(coordinates);
          setPharmacyData((prev) => ({
            ...prev,
            location: { coordinates },
          }));
          setShowMap(true);
        },
        () => alert('فشل في استرجاع الموقع.')
      );
    } else {
      alert('المتصفح لا يدعم تحديد الموقع الجغرافي.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await createMyPharmacy(pharmacyData).unwrap();
      console.log('تم الإرسال بنجاح:', response);
      alert('تم إرسال بيانات الصيدلية بنجاح!');
    } catch (error) {
      console.error('خطأ في الإرسال:', error);
      alert('حدث خطأ أثناء إرسال النموذج.');
    }
  };

  return (
    <Container>
      <Row className="py-5 justify-content-center align-items-center"   style={{ minHeight: '100vh' ,marginTop:"175px"}}>
        <Col lg={8} className="form-pharmacy d-flex flex-column align-items-center">
          <Form onSubmit={handleSubmit} className="w-100">

          {/* معلومات أساسية */}
          <Form.Group controlId="formName">
            <Form.Control
              type="text"
              name="name"
              placeholder="اسم الصيدلية..."
              value={pharmacyData.name}
              onChange={handleInputChange}
              required
            />
          </Form.Group>

          <Form.Group controlId="formAddress" className='mt-2'>
            <Form.Control
              type="text"
              name="address"
              placeholder="العنوان..."
              value={pharmacyData.address}
              onChange={handleInputChange}
              required
            />
          </Form.Group>


          {/* معلومات التواصل */}
          <Form.Group controlId="formPhone" className='mt-2'>
            <Form.Control
              type="text"
              name="phone"
              placeholder="رقم الهاتف..."
              value={pharmacyData.phone}
              onChange={handleInputChange}
              required
            />
          </Form.Group>

          <Form.Group controlId="formOpeningHours" className='mt-2'>
            <Form.Control
              type="text"
              name="openingHours"
              placeholder="ساعات العمل..."
              value={pharmacyData.openingHours}
              onChange={handleInputChange}
              required
            />
          </Form.Group>

          {/* صورة ووصف */}
          <Form.Group controlId="formImageUrl" className='mt-2'>
            <Form.Control
              type="url"
              name="imageUrl"
              placeholder=" رابط صورة للصيدلية..."
              value={pharmacyData.imageUrl}
              onChange={handleInputChange}
            />
          </Form.Group>

          <Form.Group controlId="formDescription" className='mt-2'>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              placeholder="الوصف..."
              value={pharmacyData.description}
              onChange={handleInputChange}
            />
          </Form.Group>

          {/* الخدمات */}
          <Form.Group controlId="formServices" className='my-3'>
            <Form.Label style={{ direction: 'rtl', textAlign: 'right' }}>
              قم بتحديد خدمات الصيدلية
            </Form.Label>
            {['توصيل الطلبات', 'خدمة 24/7', 'خدمة منازل'].map((service) => (
              <Form.Check
                key={service}
                type="checkbox"
                label={service}
                value={service}
                checked={pharmacyData.services.includes(service)}
                onChange={(e) => {
                  const { checked, value } = e.target;
                  setPharmacyData((prev) => ({
                    ...prev,
                    services: checked
                      ? [...new Set([...prev.services, value])]
                      : prev.services.filter((s) => s !== value),
                  }));
                }}
              />
            ))}
          </Form.Group>

          {/* أيام الدوام */}
          <Form.Group controlId="formWorkingDays" className="mt-2">
  <Form.Label style={{ direction: 'rtl', textAlign: 'right' }}>
    قم بتحديد أيام دوام الصيدلية
  </Form.Label>
  <Row>
    {['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'].map((day) => (
      <Col xs={6} md={4} key={day}>
        <Form.Check
          type="checkbox"
          label={day}
          value={day}
          checked={pharmacyData.services.includes(day)}
          onChange={(e) => {
            const { checked, value } = e.target;
            setPharmacyData((prev) => ({
              ...prev,
              services: checked
                ? [...new Set([...prev.services, value])]
                : prev.services.filter((s) => s !== value),
            }));
          }}
        />
      </Col>
    ))}
  </Row>
</Form.Group>


          {/* وسائل التواصل الاجتماعي */}
          <Row>
            <Col>
              <Form.Group controlId="formFacebook" className='mt-2'>
                <Form.Control
                  type="url"
                  name="facebook"
                  placeholder="رابط فيسبوك..."
                  value={pharmacyData.socialMedia.facebook}
                  onChange={handleSocialMediaChange}
                />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group controlId="formInstagram" className='mt-2'>
                <Form.Control
                  type="url"
                  name="instagram"
                  placeholder="رابط إنستغرام..."
                  value={pharmacyData.socialMedia.instagram}
                  onChange={handleSocialMediaChange}
                />
              </Form.Group>
            </Col>
          </Row>

          {/* الموقع الإلكتروني */}
          <Form.Group controlId="formWebsite" className='mt-2'>
            <Form.Control
              type="url"
              name="website"
              placeholder="رابط الموقع الإلكتروني..."
              value={pharmacyData.website}
              onChange={handleInputChange}
            />
          </Form.Group>
          
          {/* معلومات الموقع */}
          <div className="mt-2 w-100">
             {/* <input type="text" value={coordinates.join(', ')} readOnly placeholder="Select your location from the map" className="user-input" /> */}
                <Button onClick={handleLocation} variant="secondary" className="btn my-2 w-50 mx-auto">📍 الموقع</Button>


            {showMap && <Map position={position} setPosition={setPosition} />}
          </div>

          <button variant="primary" type="submit" className="btn-submit mx-auto mt-4 w-50">
            إرسال
          </button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default CreatePharmacy;
