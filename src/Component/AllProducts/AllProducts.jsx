import React, { useEffect } from 'react'
import Medicine from '../Medicines/Medicine'
import { Col, Container, Row } from 'react-bootstrap'
import { useGetDataQuery } from '../../redux/feature/api/Api'

const AllProducts = () => {
    const {data:products,isLoading,error} = useGetDataQuery('products/products')
    useEffect(()=>{
        products && console.log(products);
        
    },[products])
  return (
    <Container>
         {/* <Row className='d-flex gy-3 mx-auto' style={{minHeight:'100vh' , paddingTop:'190px'}}> */}
            {/* <Col lg={3}>
                    <div className="content">

                    </div>
            </Col> */}
            {/* <Col lg={8} md={9} sm={8} xs={8}> */}
                   <Row  className='d-flex gy-3 mx-auto' style={{minHeight:'100vh' , paddingTop:'190px'}}>
                   {products?.map((medicine,i)=>(
                    <Col lg={3} md={4} sm={6} xs={10} key={i}>
                    <Medicine  medicine={medicine} pharmacyId={''}/>

                    </Col>
                ))}
                   </Row>
            {/* </Col> */}
        {/* </Row> */}
    </Container>
  )
}

export default AllProducts