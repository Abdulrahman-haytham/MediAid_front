import React, { useState, useEffect } from 'react';
import { Button, Form, Col, Row, Container } from 'react-bootstrap';
import './Pharmacy.css';
import { useGetDataQuery, useUpdateMyParmacyMutation } from '../../redux/feature/api/Api';
import Map from '../Map/Map';
import { toast } from 'react-toastify';
import { data } from 'react-router-dom';

const dayMap = {
  Sunday: 'الأحد',
  Monday: 'الاثنين',
  Tuesday: 'الثلاثاء',
  Wednesday: 'الأربعاء',
  Thursday: 'الخميس',
  Friday: 'الجمعة',
  Saturday: 'السبت',
};

const reverseDayMap = Object.fromEntries(Object.entries(dayMap).map(([en, ar]) => [ar, en]));

const MyPharmacy = () => {
  const { data: myPharmacy } = useGetDataQuery('/pharmacies/getMyPharmacy');
  const [updatePharmacy, { isLoading }] = useUpdateMyParmacyMutation();

  const [position, setPosition] = useState(null);
  const [showMap, setShowMap] = useState(false);

  const [openingMorningFrom, setOpeningMorningFrom] = useState('');
  const [openingMorningTo, setOpeningMorningTo] = useState('');
  const [openingEveningFrom, setOpeningEveningFrom] = useState('');
  const [openingEveningTo, setOpeningEveningTo] = useState('');

  const [pharmacyData, setPharmacyData] = useState({
    name: '',
    address: '',
    location: { coordinates: [0, 0] },
    phone: '',
    openingHours: { formatted: '', raw: {} },
    imageUrl: '',
    description: '',
    services: [],
    workingDays: [],
    socialMedia: { facebook: '', instagram: '' },
    website: '',
  });

  useEffect(() => {
    console.log(myPharmacy,'mypharmacy');
    
    if (myPharmacy?.pharmacy) {
      const pharmacy = myPharmacy.pharmacy;
      const arabicDays = pharmacy.workingDays?.map((day) => dayMap[day] || day);

      setPharmacyData({ ...pharmacy, workingDays: arabicDays });

      setPosition({
        lat: pharmacy.location.coordinates[1],
        lng: pharmacy.location.coordinates[0],
      });

      const rawHours = pharmacy.openingHours?.raw;
      if (rawHours?.morning) {
        setOpeningMorningFrom(rawHours.morning.from || '');
        setOpeningMorningTo(rawHours.morning.to || '');
      }
      if (rawHours?.evening) {
        setOpeningEveningFrom(rawHours.evening.from || '');
        setOpeningEveningTo(rawHours.evening.to || '');
      }
    }
  }, [myPharmacy]);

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const englishDays = pharmacyData.workingDays.map((day) => reverseDayMap[day] || day);

    const updatedData = {
      ...pharmacyData,
      openingHours: {
        formatted: `الصباح: من ${openingMorningFrom} إلى ${openingMorningTo}, المساء: من ${openingEveningFrom} إلى ${openingEveningTo}`,
        raw: {
          morning: {
            from: openingMorningFrom,
            to: openingMorningTo,
          },
          evening: {
            from: openingEveningFrom,
            to: openingEveningTo,
          },
        },
      },
      services: Array.isArray(pharmacyData.services) ? pharmacyData.services : [],
      workingDays: englishDays,
      location: {
        type: 'Point',
        coordinates: position
          ? [position.lng, position.lat]
          : pharmacyData.location.coordinates,
      },
    };

    try {
      const res = await updatePharmacy(updatedData).unwrap();
      if (res?.pharmacy) {
        setPharmacyData(res.pharmacy);
        toast.success('✅ تم التحديث بنجاح');
      }
    } catch (err) {
      console.error(err);
      toast.error('❌ فشل التحديث');
    }
  };

  return (
    <Container>
      <Row className="py-5 justify-content-center" style={{ marginTop: '175px' }}>
        <Col className="form-pharmacy mx-3">
          <Form onSubmit={handleSubmit} className="w-100">
            <Row>
              <Col md={4}>
                <Form.Group controlId="formName">
                  <Form.Label>اسم الصيدلية</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={pharmacyData.name}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="formPhone">
                  <Form.Label>رقم الهاتف</Form.Label>
                  <Form.Control
                    type="text"
                    name="phone"
                    value={pharmacyData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="formAddress">
                  <Form.Label>العنوان</Form.Label>
                  <Form.Control
                    type="text"
                    name="address"
                    value={pharmacyData.address}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row className="gy-3">
              <Col xs={12} md={6}>
                <Form.Group>
                  <Form.Label>ساعات العمل صباحاً</Form.Label>
                  <Row className="align-items-center gy-2">
                    <Col xs={1}><span>من</span></Col>
                    <Col xs={5}>
                      <Form.Control
                        type="time"
                        value={openingMorningFrom}
                        onChange={(e) => setOpeningMorningFrom(e.target.value)}
                      />
                    </Col>
                    <Col xs={1}><span>حتى</span></Col>
                    <Col xs={5}>
                      <Form.Control
                        type="time"
                        value={openingMorningTo}
                        onChange={(e) => setOpeningMorningTo(e.target.value)}
                      />
                    </Col>
                  </Row>
                </Form.Group>
             
              </Col>

              <Col xs={12} md={6}>
              <Form.Group className="">
                  <Form.Label>ساعات العمل مساءً</Form.Label>
                  <Row className="align-items-center gy-2">
                    <Col xs={1}><span >من</span></Col>
                    <Col xs={5}>
                      <Form.Control
                        type="time"
                        value={openingEveningFrom}
                        onChange={(e) => setOpeningEveningFrom(e.target.value)}
                      />
                    </Col>
                    <Col xs={1}><span >حتى</span></Col>
                    <Col xs={5}>
                      <Form.Control
                        type="time"
                        value={openingEveningTo}
                        onChange={(e) => setOpeningEveningTo(e.target.value)}
                      />
                    </Col>
                  </Row>
                </Form.Group>
              </Col>

              <Col xs={12} md={6}>
                <Form.Group controlId="formImageUrl">
                  <Form.Label>رابط صورة الصيدلية</Form.Label>
                  <Form.Control
                    type="url"
                    name="imageUrl"
                    value={pharmacyData.imageUrl}
                    onChange={handleInputChange}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group controlId="formServices">
              <Form.Label>الخدمات</Form.Label>
              <Row>
                {['توصيل الأدوية', 'استشارات طبية', 'فحص الصيدلية'].map((service) => (
                  <Col md={4} key={service}>
                    <Form.Check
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
                  </Col>
                ))}
              </Row>
            </Form.Group>

            <Form.Group controlId="formWorkingDays" className="mt-2">
              <Form.Label>قم بتحديد أيام دوام الصيدلية</Form.Label>
              <Row>
                {Object.values(dayMap).map((day) => (
                  <Col xs={6} md={4} key={day}>
                    <Form.Check
                      type="checkbox"
                      label={day}
                      value={day}
                      checked={pharmacyData.workingDays.includes(day)}
                      onChange={(e) => {
                        const { checked, value } = e.target;
                        setPharmacyData((prev) => ({
                          ...prev,
                          workingDays: checked
                            ? [...new Set([...prev.workingDays, value])]
                            : prev.workingDays.filter((d) => d !== value),
                        }));
                      }}
                    />
                  </Col>
                ))}
              </Row>
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group controlId="formFacebook">
                  <Form.Label>رابط فيسبوك</Form.Label>
                  <Form.Control
                    type="url"
                    name="facebook"
                    value={pharmacyData.socialMedia.facebook}
                    onChange={handleSocialMediaChange}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="formInstagram">
                  <Form.Label>رابط إنستغرام</Form.Label>
                  <Form.Control
                    type="url"
                    name="instagram"
                    value={pharmacyData.socialMedia.instagram}
                    onChange={handleSocialMediaChange}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group controlId="formWebsite">
                  <Form.Label>رابط الموقع الإلكتروني</Form.Label>
                  <Form.Control
                    type="url"
                    name="website"
                    value={pharmacyData.website}
                    onChange={handleInputChange}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="formDescription">
                  <Form.Label>الوصف</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="description"
                    value={pharmacyData.description}
                    onChange={handleInputChange}
                  />
                </Form.Group>
              </Col>
            </Row>

            <div className="mt-4 text-end">
              <Button
                variant="secondary"
                className="me-3"
                onClick={() => setShowMap(!showMap)}
              >
                📍 الموقع
              </Button>
              {showMap && <Map position={position} setPosition={setPosition} />}
            </div>

            <button type="submit" className="btn-submit mx-auto mt-4 px-2">
              {isLoading ? '...جارٍ الحفظ' : 'حفظ التعديلات'}
            </button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default MyPharmacy;
