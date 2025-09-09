import React from 'react'
import './Carousel.css'
import {Carousel, Col, Container, Row } from 'react-bootstrap';
import img1 from '../../../assets/11.png'
import img2 from '../../../assets/12.png';
import img3 from '../../../assets/13.png';
// import img from '../../../assets/pharmicist.jpg';
// import { Fade } from 'react-awesome-reveal';

function Carusel() {
  return (
    <Carousel fade className='w-100'>
      <Carousel.Item className='img-slider w-100 '>
         <div className="d-flex flex-row justify-content-center align-items-center">
                <img src={img1} alt="" 
            className='w-100'
               style={{ height: "400px" }}
            />
         </div>
      </Carousel.Item>
      <Carousel.Item className='img-slider w-100'>
      <div className="d-flex flex-row justify-content-center align-items-center">
        <img src={img2} alt=""
          className='w-100'
          style={{ height: "400px"}}
        />
        </div>
      </Carousel.Item>
      <Carousel.Item className='img-slider w-100'>
      <div className="d-flex flex-row justify-content-center align-items-center">
      <img src={img3} alt=""  
      className='w-100'
      // , objectFit: "cover"
      style={{ height: "400px" }}
      />
        
        </div>
      </Carousel.Item>
      {/* <Container> */}
        {/* <Row className='d-flex  justify-content-between align-items-between '>
        <Col lg={5} className="txt d-flex justify-content-center align-items-center ">
        
        <Fade
         style={{ margin: "auto" }}
         delay={300}
         direction="right"
         triggerOnce={true}
         cascade
        >
          <div className='mb-2 mt-3'>
          مرحباً بكم في  <span className='mediaid'> MediAid </span> 
        <p>
        {/* Easy medication  searches and a way to connect with those who need assistance! * /}
        نحن هنا لمساعدتكم في العثور على الأدوية التي تحتاجونها، 
     بأقرب صيدلية إليكم!

        </p>
          </div>

       
        </Fade>
        </Col>
        <Col lg={7} className="content-img" >
          <img src={img} alt="" className='img' />
        </Col>
      </Row> */}
    
    
      {/* </Container> */}
    </Carousel>
     
  )
}

export default Carusel