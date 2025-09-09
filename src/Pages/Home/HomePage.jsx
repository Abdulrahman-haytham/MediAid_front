import React from 'react';
import SubTitle from '../../Component/Utility/SubTitle/SubTitle';
import Carousel from '../../Component/HomePage/Carousel/Carousel';
import Categories from '../../Component/Categories/Categories';
import Medicines from '../../Component/Medicines/Medicines';
import AllPharmaciest from '../../Component/AllPharmacist/AllPharmaciest';

// import { DotLottieReact } from 'lottie-react';
// import Loader from '../../Component/Loader/Loader'
// import Lottie from 'lottie-react';
const HomePage = () => {
  
  return (
    <div className='pb-5' style={{ minHeight: "100vh",marginTop:'155px'}}>
      <Carousel />
      <SubTitle title="التصنيفات" />
      <Categories />
      <SubTitle title="كل الأدوية" btnTitle={'المزيد'}  path={'/products'}/>
      <Medicines/>
      <SubTitle title="منتجات العناية بالبشرة" icon={'👌'} btnTitle={`المزيد`}/>
      <Medicines/>
      
      <SubTitle title="مسكنات الألم" icon={'💊'} btnTitle={'المزيد'}/>
       <Medicines/>
      <SubTitle title="أدوية مهمة لكل منزل " icon={'🏠'} btnTitle={'المزيد'}/>
       <Medicines/>
      <SubTitle title="كل الصيدليات" btnTitle={'المزيد'} />
       <AllPharmaciest/>
     <div>
     {/* <Loader/>


    <Lottie
      src="https://lottie.host/8a65e446-0341-45b8-a8f9-0ee991f06ba5/4F5jhjhnA7.lottie"
      loop
      autoplay
    /> */}

     </div>
      {/* {medicinesData && <Medicines medicines={medicinesData} />} */}
    </div>
  );
};

export default HomePage;
