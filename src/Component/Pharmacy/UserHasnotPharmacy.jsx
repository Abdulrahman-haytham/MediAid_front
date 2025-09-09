import React from 'react'
import { useGetDataQuery } from '../../redux/feature/api/Api';

const UserHasnotPharmacy = () => {
    const {data:hasnotPharmacy,isLoading, error} = useGetDataQuery('pharmacies/');
    hasnotPharmacy&& console.log(hasnotPharmacy);
  return (
    <div>UserHasnotPharmacy</div>
  )
}

export default UserHasnotPharmacy