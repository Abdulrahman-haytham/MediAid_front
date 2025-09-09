import React, { useEffect, useState } from 'react';
import { Card } from 'react-bootstrap';
import './PharmacistOrder.css';
import { Fade } from 'react-awesome-reveal';
import { useUpdateDataMutation } from '../../redux/feature/api/Api';
import { RxUpdate } from "react-icons/rx";

const CardOrder = ({ order }) => {
  const [status, setStatus] = useState('');
  const [availableStatuses, setAvailableStatuses] = useState([]); //  الخيارات المتاحة
  const [updateData] = useUpdateDataMutation();

  useEffect(() => {
    if (order) {
      setStatus(order.status || '');
      // تحديد الخيارات المتاحة حسب الحالة الحالية
      let options = [];
      if (order.status === 'pending') {
        options = ['accepted', 'rejected'];
      } else if (order.status === 'accepted' || order.status === 'preparing' || order.status === 'in_delivery') {
        options = ['preparing', 'in_delivery', 'delivered'];
      } 
      if (order.status !== 'preparing' && order.status !== 'in_delivery' && order.status !== 'delivered') {
        options.push('canceled');
      }
      setAvailableStatuses(options);
    }
  }, [order]);

  const updateOrder = async (id) => {
    if (!id) return;
    try {
      const res = await updateData({
        url: `orders/${id}/status`,
        body: {
          status: status,
        }
      });
      console.log(res);
      alert("✅ تم تعديل حالة الطلب بنجاح");
    } catch (error) {
      console.log(error);
      alert("❌ حصل خطأ أثناء التعديل");
    }
  };

  return (
    <Fade
      className="h-100 "
      delay={0}
      direction="right"
      triggerOnce={true}
      cascade
    >
      <Card className='flex-fill'  style={{  boxShadow: '0 0 12px var(--second--color)' }}>
        <div className='p-4'>
          <div className="order-details m-auto">
            <div className="txt-details">
              <span className="label ps-1">نوع الطلب:</span>
              <span>{order?.orderType || "Not Available"}</span>
            </div>

            <div className="txt-details d-flex align-items-center">
              <span className="label">حالة الطلب:</span>
              <select
                className="form-select pe-4 "
                style={{ width: '50%' }}
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="">اختر الحالة</option>
                {availableStatuses.map((stat, idx) => (
                  <option key={idx} value={stat}>{stat}</option>
                ))}
              </select>
              <button
                className='btn ms-1 text-danger p-0'
                onClick={() => updateOrder(order?._id)}
              >
                <RxUpdate />
              </button>
            </div>

            <div className="txt-details">
              <span className="label ps-1">عنوان الطلب:</span>
              <span className="ps-2">{order?.deliveryAddress || "Not Available"}</span>
            </div>

            <div className="txt-details">
              <span className="label ps-1">كامل السعر:</span>
              <span className="ps-2">{order?.totalPrice || "Not Available"}</span>
            </div>
          </div>

          <div className="email-detail text-center mt-3">
            <span className="label ps-1">ايميل المستخدم:</span>
            <span className="ps-2">{order?.userId.email || "Not Available"}</span>
          </div>
        </div>
      </Card>
    </Fade>
  );
};

export default CardOrder;
