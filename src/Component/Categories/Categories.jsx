import React, { useEffect, useState } from 'react';
import './Categories.css';
import { useGetDataQuery } from '../../redux/feature/api/Api';
import defImg from '../../assets/7.jpg';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import Slider from 'react-slick';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const Categories = () => {
  const { data, isLoading } = useGetDataQuery('categories/all');
  const [categories, setCategories] = useState([]);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    if (data?.categories) {
      setCategories(data.categories);
      console.log(data?.categories);
      
    }

    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [data]);

  // تحديد الحد الأدنى لاستخدام السلايدر حسب حجم الشاشة
  const getSliderThreshold = () => {
    if (windowWidth <= 480) return 2;
    if (windowWidth <= 768) return 3;
    return 5;
  };

  const shouldUseSlider = categories.length > getSliderThreshold();

  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow:
      windowWidth <= 480
        ? 2
        : windowWidth <= 768
        ? 3
        : windowWidth <= 1024
        ? 5
        : 6,
    slidesToScroll: 1,
    swipeToSlide: true,
    autoplay: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 3 } },
      { breakpoint: 480, settings: { slidesToShow: 2 } },
    ],
  };

  const renderCategoryItem = (category, index) => (
    <div key={index} className="cat text-center">
      <Link to={`/categories/getProductsByCategory/${category?._id}`}>
        <img src={category.image || defImg} alt={category.name} className="cat-img" />
        <p className="text-cat">{category.name}</p>
      </Link>
    </div>
  );

  return (
    <Container className='my-4'>
      {isLoading ? (
        <Row className="justify-content-center">
          {[...Array(6)].map((_, i) => (
            <Col key={i} xs={4} sm={3} md={2} className="text-center mb-3">
              <Skeleton height={100} width={100} circle />
              <Skeleton width={80} className="mt-2 mx-auto" />
            </Col>
          ))}
        </Row>
      ) : shouldUseSlider ? (
        <Slider {...settings} className="slider2">
          {categories.map(renderCategoryItem)}
        </Slider>
      ) : (
        <Row className="justify-content-center">
          {categories.map((category, index) => (
            <Col key={index} xs={6} sm={4} md={3} lg={2} className="text-center mb-3">
              {renderCategoryItem(category, index)}
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default Categories;
