import React, { useCallback, useEffect, useState } from 'react';
import { Button, Form, Modal, Alert, Card, Row, Col } from 'react-bootstrap';
import { useCreateKafuPostMutation, useGetDataQuery } from '../../redux/feature/api/Api';
import { toast } from 'react-toastify';
import { FaMapMarkerAlt, FaClock, FaCapsules, FaHospital } from 'react-icons/fa';
import './KafuPost.css';
import { Fade } from 'react-awesome-reveal';
import axios from 'axios';
import Cookies from 'universal-cookie';

const KafouPost = () => {
  const { data: posts = [], error, isLoading } = useGetDataQuery('/kafu-posts');
  const [createPost] = useCreateKafuPostMutation();
  const cookies = new Cookies();
  const token = cookies.get('token');
  const [showPostModal, setShowPostModal] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: '',
    areaName: '',
    pharmacyName: '',
    medicineName: '',
    expiresInDays: ''
  });

  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    console.log('post:', posts);
  }, [posts]);

  const handleClosePostModal = useCallback(() => {
    setShowPostModal(false);
    setErrorMessage('');
    setFormData({
      title: '',
      description: '',
      type: '',
      areaName: '',
      pharmacyName: '',
      medicineName: '',
      expiresInDays: ''
    });
  }, []);

  const handleShowPostModal = () => setShowPostModal(true);

  const handleInputChange = useCallback((field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const handleSubmit = async () => {
    if (!token) {
      toast.error('يجب تسجيل الدخول أولاً قبل إضافة منشور');
      return;
    }

    const { title, description, type, areaName, expiresInDays, pharmacyName, medicineName } = formData;

    if (!title || !description || !type || !areaName || !pharmacyName || !medicineName) {
      setErrorMessage('يرجى تعبئة جميع الحقول المطلوبة.');
      return;
    }

    if (!['Medicine Payment', 'Medicine Delivery'].includes(type)) {
      setErrorMessage('نوع المنشور يجب أن يكون إما "Medicine Payment" أو "Medicine Delivery".');
      return;
    }

    const body = {
      title,
      description,
      type,
      pharmacyName,
      medicineName,
      areaName,
      status: 'Open',
      ...(expiresInDays && {
        expiresAt: new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000).toISOString()
      })
    };

    try {
      await createPost(body).unwrap();
      toast.success('تم إنشاء المنشور بنجاح');
      handleClosePostModal();
    } catch (err) {
      setErrorMessage(err?.data?.error || 'حدث خطأ أثناء إضافة المنشور');
    }
  };

  // 🔹 دالة لحساب كم يوم باقي
  const calculateRemainingDays = (expiresAt) => {
    if (!expiresAt) return null;
    const now = new Date();
    const expiry = new Date(expiresAt);
    const diffTime = expiry - now;
    return diffTime > 0 ? Math.ceil(diffTime / (1000 * 60 * 60 * 24)) : 0;
  };

  return (
    <div className="text-center px-3" style={{ minHeight: '100vh', paddingTop: '160px' }}>
      <button className="btn-modal my-4 p-2" onClick={handleShowPostModal}>
        + إضافة طلب مساعدة
      </button>

      {isLoading && <p>جاري تحميل المنشورات...</p>}
      {error && <p>حدث خطأ أثناء جلب البيانات.</p>}

      <Row xs={1} md={2} lg={3} className="g-4">
        {posts?.map((post, index) => {
          const daysLeft = calculateRemainingDays(post.expiresAt);
          return (
            <Col key={post._id || index}>
              <Fade className="h-100" delay={0} direction="right" triggerOnce cascade>
                <Card className="card-kafu">
                  <div className="px-3 pt-3">
                    <h5 className="text-danger fs-5">{post.title}</h5>
                    <Card.Text className="card-text">{post.description}</Card.Text>

                    {/* ✅ صف أول: الصيدلية والدواء */}
                    <div className="d-flex justify-content-between mb-1">
                      <div className="d-flex align-items-center gap-2">
                        <FaHospital className="text-muted" />
                        <small>الصيدلية: {post.pharmacyName || 'غير محددة'}</small>
                      </div>
                      <div>
                        <div className="d-flex align-items-center gap-2">
                          <FaCapsules className="text-muted" />
                          <small>الدواء: {post.medicineName || 'غير محدد'}</small>
                        </div>
                        {post.expiresAt && (
                          <div className="d-flex align-items-center gap-2 ms-4 mt-1">
                            <FaClock className="text-muted" />
                            <small>
                              {daysLeft > 0 ? `عدد الأيام المتبقية: ${daysLeft}` : 'منتهي'}
                            </small>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* ✅ الموقع بجهة لحال */}
                    <div className="d-flex justify-content-start align-items-center gap-2 mb-2">
                      <FaMapMarkerAlt className="text-muted" />
                      <small>{post.areaName || 'غير محددة'}</small>
                    </div>

                    <div className="d-flex justify-content-between mt-2">
                      <span className="badge bg-secondary">{post.type}</span>
                      <span className={`badge ${post.status === 'Open' ? 'bg-success' : 'bg-danger'}`}>
                        {post.status === 'Open' ? 'مفتوح' : 'مغلق'}
                      </span>
                    </div>
                  </div>
                  <Button variant="outline-dark" className="btn-card mt-auto">
                    التفاصيل
                  </Button>
                </Card>
              </Fade>
            </Col>
          );
        })}
      </Row>

      {/* Modal لإضافة المنشور */}
      <Modal size="md" centered show={showPostModal} onHide={handleClosePostModal} >
        <Modal.Header >
          <Modal.Title>إضافة منشور جديد</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
          <Form>
            <Form.Control
              type="text"
              placeholder="العنوان *"
              value={formData.title}
              className="my-2"
              onChange={(e) => handleInputChange('title', e.target.value)}
            />
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="الوصف التفصيلي *"
              value={formData.description}
              className="my-2"
              onChange={(e) => handleInputChange('description', e.target.value)}
            />

            {/* النوع كـ Select */}
            <Form.Select
              className="my-2"
              value={formData.type}
              onChange={(e) => handleInputChange('type', e.target.value)}
            >
              <option value="">اختر النوع *</option>
              <option value="Medicine Payment">Medicine Payment</option>
              <option value="Medicine Delivery">Medicine Delivery</option>
            </Form.Select>

            <Form.Control
              type="text"
              placeholder="اسم الصيدلية *"
              value={formData.pharmacyName}
              className="my-2"
              onChange={(e) => handleInputChange('pharmacyName', e.target.value)}
            />
            <Form.Control
              type="text"
              placeholder="اسم الدواء *"
              value={formData.medicineName}
              className="my-2"
              onChange={(e) => handleInputChange('medicineName', e.target.value)}
            />
            <Form.Control
              type="text"
              placeholder="اسم المنطقة *"
              value={formData.areaName}
              className="my-2"
              onChange={(e) => handleInputChange('areaName', e.target.value)}
            />
            <Form.Control
              type="number"
              placeholder="عدد الأيام (اختياري)"
              value={formData.expiresInDays}
              className="my-2"
              onChange={(e) => handleInputChange('expiresInDays', e.target.value)}
            />
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClosePostModal}>إلغاء</Button>
          <button className='btn-modal' onClick={handleSubmit}>إضافة</button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default KafouPost;
