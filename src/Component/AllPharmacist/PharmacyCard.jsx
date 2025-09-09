import React from 'react';
import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './AllPharmaciest.css';
import defaultImage from '../../assets/4.jpg'; // صورة افتراضية في حال لم تتوفر صورة للصيدلية

const PharmacyCard = ({ Pharmacy }) => {
  if (!Pharmacy) return null;
  Pharmacy && console.log(Pharmacy._id);
  
  return (
    <Card className='card-ph me-1' >
      <Link to={`/pharmacies/getPharmacyMedicines/${Pharmacy._id}`}>
        <Card.Img 
          variant='top' 
          src={Pharmacy.imageUrl || defaultImage} 
          className='img-ph' 
          alt={Pharmacy.name} 
        />
      </Link>

      <div className='px-2'>
        <h5 className='text-danger fs-5 mt-2 mx-auto '>صيدلية {Pharmacy.name}  </h5>

        <div className="info-item">
          <strong>العنوان:</strong> {Pharmacy.address || 'غير متوفر'}
        </div>

        {/* <div className="info-item">
          <strong>ساعات العمل:</strong> {Pharmacy.openingHours || 'غير محددة'}
        </div> */}

        <div className="info-item">
          <strong>الهاتف:</strong> {Pharmacy.phone || 'غير متوفر'}
        </div>
{/* 
        <div className="info-item">
          <strong>أيام العمل:</strong> {Pharmacy.workingDays || 'غير محددة'}
        </div> */}

       
        {Pharmacy.averageRating !== undefined && (
          <div className="info-item">
            <strong>التقييم:</strong> {Pharmacy.averageRating} ⭐
          </div>
        )}
      </div>
    </Card>
  );
};

export default PharmacyCard;
