import React, { useEffect, useState } from 'react'
import { useGetDataQuery } from '../../redux/feature/api/Api'
import { Card, Container, Row, Col } from 'react-bootstrap'
import './PharmacistOrder.css'
import CardOrder from './CardOrder'

const PharmacistOrder = () => {
  const { data } = useGetDataQuery('pharmacies/getMyPharmacyOrders')
  const [myOrders, setMyOrders] = useState([])

  useEffect(() => {
    if (data) {
      console.log(data)
      setMyOrders(data?.orders)
    }
  }, [data])

  if (!myOrders.length) {
    return <h4 className="text-center mt-5" style={{minHeight:'90vh'}}>لا يوجد طلبات حالياً</h4>
  }

  return (
    <Container>
    <div style={{minHeight:'100vh' ,paddingTop:'90px'}} >
      <h2 className='title-text'>
        طلبات الصيدلية : 
      </h2>
    <Row className="px-2 mb-4 mt-5" >
        {myOrders.map((order, i) => (
          <Col key={i} md={6} className="mb-4">
            <CardOrder order={order} />
          </Col>
        ))}
      </Row>
    </div>
    </Container>
  )
}

export default PharmacistOrder
