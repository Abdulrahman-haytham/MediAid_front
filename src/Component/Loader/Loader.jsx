import Lottie from "lottie-react";
import groovyWalkAnimation from "./load.json";
import './Loader.css'
const Loader = () => {
  return (
    <div className="loader" >
      <Lottie animationData={groovyWalkAnimation} 
      style={{width:'300px',height:'300px'}}
      />
    </div>
  );
};

export default Loader;