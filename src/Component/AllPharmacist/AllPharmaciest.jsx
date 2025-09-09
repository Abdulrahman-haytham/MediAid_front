import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { useGetDataQuery } from '../../redux/feature/api/Api';
import Slider from 'react-slick';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import PharmacyCard from './PharmacyCard';
import './AllPharmaciest.css';

const AllPharmaciest = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [showSlider, setShowSlider] = useState(false);

  const { data: pharmacies, error, isLoading } = useGetDataQuery('/pharmacies/');
  const { data: pharmaciesNearby } = useGetDataQuery('/pharmacies/nearby');

  useEffect(() => {
    pharmacies && console.log(pharmacies, "pharmacies");
    pharmaciesNearby && console.log(pharmaciesNearby, 'pharmaciesNearby');
  }, [pharmacies, pharmaciesNearby]);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!pharmacies) return;

    let requiredCount = 4;
    if (windowWidth <= 480) requiredCount = 1;
    else if (windowWidth <= 600) requiredCount = 2;
    else if (windowWidth <= 1024) requiredCount = 3;

    setShowSlider(pharmacies.length > requiredCount);
  }, [windowWidth, pharmacies]);

  const settings = {
    centerMode: true,
    className: "center",
    infinite: true,
    slidesToShow:
      windowWidth <= 480
        ? 1
        : windowWidth <= 600
        ? 2
        : windowWidth <= 1024
        ? 3
        : 4,
    dots: false,
    autoplay: false,
    speed: 4000,
    swipeToSlide: true,
    cssEase: "linear",
  };

  if (error) return <p>حدث خطأ في جلب البيانات!</p>;

  return (
    <Container>
      <div className='px-2 my-4'>
        {isLoading ? (
          <Row>
            {[...Array(4)].map((_, i) => (
              <Col lg={3} md={4} sm={6} xs={12} key={i} className='mb-4'>
                <Card className='card-pro h-100'>
                  <Skeleton height={150} className='img-pro' />
                  <Card.Body>
                    <div className='d-flex justify-content-between mb-2'>
                      <Skeleton width={24} height={24} circle />
                      <Skeleton width={24} height={24} circle />
                    </div>
                    <Skeleton height={20} className='mb-2' />
                    <Skeleton height={15} width={'80%'} />
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          pharmacies && (
            showSlider ? (
              <Slider {...settings} className='slider'>
                {pharmacies.map((Pharmacy, i) => (
                  <div key={i}>
                    <PharmacyCard Pharmacy={Pharmacy} />
                  </div>
                ))}
              </Slider>
            ) : (
              <Row>
                {pharmacies.map((Pharmacy, i) => (
                  <Col lg={3} md={4} sm={6} xs={12} key={i} className='mb-4'>
                    <PharmacyCard Pharmacy={Pharmacy}  />
                  </Col>
                ))}
              </Row>
            )
          )
        )}
      </div>
    </Container>
  );
};

export default AllPharmaciest;
