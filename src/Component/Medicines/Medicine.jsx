import React, { useCallback, useState } from 'react';
import { Button, Card, Form, Modal, Spinner } from 'react-bootstrap';
import { FaHeart, FaCartPlus, FaPlus, FaMinus } from "react-icons/fa";
import image from '../../assets/pro12.png';
import {
  useAddDataMutation,
  useAddToCartMutation,
  useAddToFavMutation,
  useRemoveFromCartMutation,
  useToggleFavouriteMutation
} from '../../redux/feature/api/Api';
import Cookies from 'universal-cookie';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addMedicine } from '../../redux/feature/slice/MedicinetoPhaSlice';
import { toast } from 'react-toastify';
import { Fade } from 'react-awesome-reveal';
import './Medicines.css';

const Medicine = ({ medicine, pharmacyId }) => {
  const cookies = new Cookies();
  const userType = cookies.get('type');
  const token = cookies.get('token');

  const [adData] = useAddDataMutation('pharmacies/add-product');
  const dispatch = useDispatch();

  // const [addToFav] = useAddToFavMutation();
  const [addToFav] = useToggleFavouriteMutation();
  const [addToCart] = useAddToCartMutation();
  const [removeFromCart] = useRemoveFromCartMutation();

  const [isFavorited, setIsFavorited] = useState(false);
  const [isInCart, setIsInCart] = useState(false);
  const [loadingCart, setLoadingCart] = useState(false);
  const [loadingFav, setLoadingFav] = useState(false);
  const [show, setShow] = useState(false);
  const [showQuantityControls, setShowQuantityControls] = useState(false);

  const [form, setForm] = useState({
    productId: medicine?.medicineId,
    quantity: 1,
    pharmacyId: pharmacyId,
  });

  const handleInputChange = useCallback((field, value) => {
    setForm(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  const increaseQuantity = () => {
    setForm(prev => ({ ...prev, quantity: prev.quantity + 1 }));
  };

  const decreaseQuantity = () => {
    setForm(prev => ({ ...prev, quantity: Math.max(prev.quantity - 1, 1) }));
  };

  const addToFavourite = () => {
    if (token) {
      if (!isFavorited) {
        setLoadingFav(true);
        addToFav(medicine?._id)
          .unwrap()
          .then(() => {
            setIsFavorited(true);
            toast.success('تمت الإضافة إلى المفضلة');
          })
          .catch(() => toast.error('فشل في الإضافة إلى المفضلة'))
          .finally(() => setLoadingFav(false));
      }
    } else {
      toast.error('عليك تسجيل الدخول اولا');
    }
  };

  const addToCartHandler = async () => {
    if (token) {
      if (!showQuantityControls) {
        // أول ضغطة فقط تعرض التحكم في الكمية
        setShowQuantityControls(true);
        return;
      }

      if (!isInCart) {
        setLoadingCart(true);
        const res = await addToCart(form)
          .unwrap()
          .then(() => {
            setIsInCart(true);
            toast.success("تمت الإضافة إلى السلة");
          })
          .catch(() => toast.error('فشل في الإضافة إلى السلة'))
          .finally(() => setLoadingCart(false));

        console.log(res, 'addtoCart');
      } else {
        if (window.confirm("هل أنت متأكد أنك تريد إزالة هذا المنتج من السلة؟")) {
          setLoadingCart(true);
          removeFromCart(medicine?._id)
            .unwrap()
            .then(() => {
              setIsInCart(false);
              setShowQuantityControls(false); // إخفاء تحكم الكمية بعد الحذف
              toast.success("تمت الإزالة من السلة");
            })
            .catch(() => toast.error("فشل في الإزالة من السلة"))
            .finally(() => setLoadingCart(false));
        }
      }
    } else {
      toast.error('عليك تسجيل الدخول اولا ');
    }
  };

  const addToPharmacy = (id) => {
    const { productId, price, quantity } = form;
    if (!productId || !price || !quantity || price <= 0 || quantity <= 0) {
      toast.warn("يرجى إدخال سعر وكمية صالحة");
      return;
    }

    console.log(id, 'phId');

    dispatch(addMedicine({
      medicineId: productId,
      price: Number(price),
      quantity: Number(quantity)
    }));

    handleClose();
    toast.success("تمت إضافة الدواء إلى الصيدلية");
  };

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <Card className='card-pro me-1'>
  <div>
    <Link to={`/products/products/${medicine?._id}`}>
      <Card.Img
        variant='top'
        src={medicine.imageUrl}
        className='img-pro'
        alt="صورة الدواء"
      />
    </Link>

    <div className='icon-container'>
      <i className='icon-card-heart' onClick={addToFavourite}>
        {loadingFav
          ? <Spinner animation="border" size="sm" />
          : <FaHeart color={isFavorited ? 'red' : 'gray'} />}
      </i>

      {pharmacyId && (
        <i className='icon-card-cart' onClick={addToCartHandler}>
          {loadingCart
            ? <Spinner animation="border" size="sm" />
            : <FaCartPlus color={isInCart ? 'green' : 'gray'} />}
        </i>
      )}
    </div>
  </div>

  <div className='px-2'>
    {/* الاسم إذا موجود */}
    {medicine?.name && (
      <h5 className='text-danger fs-5'>{medicine.name}</h5>
    )}

    {/* التحكم بالكمية */}
    {showQuantityControls && (
      <div className="d-flex justify-content-center align-items-center gap-2 my-2 animate-fade-in">
        <Button size="sm" variant="outline-secondary" onClick={decreaseQuantity}><FaMinus /></Button>
        <span className="fw-bold">{form.quantity}</span>
        <Button size="sm" variant="outline-secondary" onClick={increaseQuantity}><FaPlus /></Button>
      </div>
    )}

    {/* الوصف إذا موجود */}
    {medicine?.description && (
      <Card.Text>
        {medicine.description.length <= 44
          ? medicine.description
          : `${medicine.description.slice(0, 45)}...`}
      </Card.Text>
    )}

    {/* السعر إذا موجود */}
    {medicine?.price && (
      <Fade className="w-100 text-center" delay={0} direction="up" triggerOnce cascade>
        <div className="d-flex justify-content-between align-items-center px-2 mb-2 mt-auto">
          <p className='price'>${medicine.price}</p>
        </div>
      </Fade>
    )}
  </div>

  {userType === 'pharmacist' && (
    <button onClick={handleShow} className='btn btn-outline-dark mx-2 mb-1'>
      أضف إلى صيدليتي
    </button>
  )}

  <Modal centered show={show} onHide={handleClose}>
    <Modal.Header>
      <Modal.Title>إضافة دواء إلى الصيدلية</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      <Form>
        <Form.Control
          type="number"
          placeholder="أدخل الكمية..."
          value={form.quantity || ''}
          className="my-2"
          onChange={e => handleInputChange('quantity', Number(e.target.value))}
          required
          min={1}
        />
        <Form.Control
          type="number"
          placeholder="أدخل السعر..."
          value={form.price || ''}
          className="my-2"
          onChange={e => handleInputChange('price', Number(e.target.value))}
          required
          min={1}
        />
      </Form>
    </Modal.Body>
    <Modal.Footer>
      <Button
        variant="secondary"
        onClick={handleClose}
        style={{ width: '80px' }}
      >
        إغلاق
      </Button>
      <button
        className='btn-modal'
        variant='none'
        onClick={() => addToPharmacy(pharmacyId)}
        style={{ width: '80px' }}
      >
        حفظ
      </button>
    </Modal.Footer>
  </Modal>
</Card>

  );
};

export default Medicine;
