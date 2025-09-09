import React, { useEffect } from 'react'
import {useGetDataQuery, useGetSearchByLocationQuery} from '../../redux/feature/api/Api'
import { useLocation } from 'react-router-dom';
import MedicineDetail from './MedicineDetail';
const MedicineDetailPhNearby = ({proName}) => {
  // const { data, error, isLoading } = useGetDataQuery('/kafuPost/');
  // const location = useLocation();
  // const params = new URLSearchParams(location.search);
  // const query = params.get('query') || '';

  // const {
  //   data: authData,
  //   error: authError,
  //   isLoading: authLoading,
  // } = useGetSearchByLocationQuery(productName, { skip: !token });
  // useEffect(() => {
    
  //     console.log(authData);
    
  // },[])
  return (
    <div style={{minHeight:'100vh'}}
    >
      <MedicineDetail />
        
    </div>
  )
}

export default MedicineDetailPhNearby