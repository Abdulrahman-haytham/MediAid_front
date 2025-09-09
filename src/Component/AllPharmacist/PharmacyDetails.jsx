import React, { useEffect, useState } from 'react'
import {  useParams } from 'react-router-dom'
import { useGetByIdQuery } from '../../redux/feature/api/Api';
import { Col, Container, Row ,Form} from 'react-bootstrap';
import Medicines from '../Medicines/Medicines';
import img from '../../assets/4.jpg'
import './AllPharmaciest.css'
import Medicine from '../Medicines/Medicine';
import Skeleton from 'react-loading-skeleton';
const PharmacyDetails = () => {
    const  pharmacyId  = useParams();
  const [MedInPha,setMedInPha] = useState([])
  const { data, isLoading, error } = useGetByIdQuery(`/pharmacies/getPharmacyMedicines/${pharmacyId.id}`);
  const { data:pharmacyDetail, isLoading:load, error:eror } = useGetByIdQuery(`/pharmacies/getPharmacyDetails/${pharmacyId.id}`);
  
    useEffect(()=>{

      pharmacyDetail && console.log(pharmacyDetail,'pharmacyDetail');

      setMedInPha(data?.medicines)
    data &&  console.log(data,'dataaaaa');
               
    },[data])
  
    if (!pharmacyId) return <div>لا يوجد معرف للصيدلية</div>;
    if (load || isLoading) return (
      <Container>
        <div className='my-5' style={{ minHeight: '100vh', paddingTop: '142px' }}>
          <h2 className='ph-name py-2 mb-5'>
            <Skeleton width={200} height={30} />
          </h2>
    
          <Row className="align-items-start gy-3">
            {/* صورة الصيدلية */}
            <Col xs={12} md={4} className='mb-4'>
              <div className="img-content text-center p-2 bg-white rounded shadow-sm">
                <Skeleton height={200} className="img-fluid rounded" />
                <Skeleton height={20} width={100} className="mt-3" />
              </div>
            </Col>
    
            {/* تفاصيل الصيدلية */}
            <Col xs={12} md={8}>
              <div className="details-pharmacy">
                {[...Array(5)].map((_, i) => (
                  <div className="details-content" key={i}>
                    <Skeleton height={20} width={'80%'} />
                  </div>
                ))}
              </div>
            </Col>
          </Row>
    
          {/* Skeleton للأدوية */}
          <div className="med-in-phar mt-5">
            <h2><Skeleton width={250} height={30} /></h2>
            <Row className="gy-3">
              {[...Array(3)].map((_, i) => (
                <Col key={i} lg={4} md={4} sm={6} xs={10} className='mx-auto'>
                  <Skeleton height={250} />
                </Col>
              ))}
            </Row>
          </div>
        </div>
      </Container>
    );
    
    if (eror) return <div style={{minHeight:'100vh'}}>حدث خطأ أثناء جلب البيانات</div>;
  
    return (
      <Container>
        <div className='my-5 ' style={{minHeight:'100vh', paddingTop: '142px'}}>
  <h2 className='ph-name py-2 mb-5'> {pharmacyDetail?.name}</h2>
      
<Row className="align-items-start gy-3">
  {/* الصورة */}
  <Col xs={12} md={4} className='mb-4'>
  <div className="img-content text-center p-2 bg-white rounded shadow-sm">
    <img src={img} alt="pharmacy" className="img-fluid rounded" />
    <h5 className="mt-3 text-secondary">{pharmacyDetail?.name}</h5>
  </div>
</Col>

  {/* التفاصيل */}
  <Col xs={12} md={8}>
    <div className="details-pharmacy">
      <div className="details-content">
        <span className="label ps-1">عنوان الصيدلية:</span>
        <span className="ps-2">{pharmacyDetail?.address || "Not Available"}</span>
      </div>

      <div className="details-content">
        <span className="label ps-1">رقم التواصل:</span>
        <span className="ps-2">{pharmacyDetail?.phone || "Not Available"}</span>
      </div>

      
      <div className="details-content">
        <span className="label ps-1">الخدمات المتوفرة  :</span>
        <div className="items-content">
          {pharmacyDetail?.services?.length > 0
            ? pharmacyDetail.services.map((service, idx) => (
                <span key={idx} className="item-badge">{service}</span>
              ))
            : <span>غير متوفر</span>}
        </div>
      </div>

      <div className="details-content">
        <span className="label ps-1">ساعات العمل:</span>
        <span className="ps-2" dir='ltr'>{pharmacyDetail?.openingHours.formatted || "Not Available"}</span>
      </div>
      <div className="details-content">
        <span className="label ps-1">أيام الدوام:</span>
        <div className="items-content">
          {pharmacyDetail?.workingDays?.length > 0
            ? pharmacyDetail.workingDays.map((day, idx) => (
                <span key={idx} className="item-badge">{day}</span>
              ))
            : <span>غير متوفر</span>}
        </div>
      </div>
    </div>
  </Col>
</Row>

        <div className="med-in-phar">
        <Row className="gy-3">
          <div className='d-flex justify-content-between '>
            <h2>الأدوية المتوفرة في الصيدلية :</h2>
           <Form>
            <Form.Control
              type="text"
              placeholder="بحث..."
              className=" mr-sm-2"
            />
            </Form>  
          </div>
          {MedInPha?.length > 0 ?
             MedInPha?.map((med, i) => (
            <Col key={i}  lg={4} md={4} sm={6} xs={10} className='mx-auto'>
              <Medicine medicine={med} pharmacyId={pharmacyDetail._id}/>
            </Col>
          ))
        : <span className='text-center'>لا يوجد ادوية في الصيدلية</span>
        }
      </Row>
        </div>
      </div>
      </Container>
    );
  };
  
export default PharmacyDetails