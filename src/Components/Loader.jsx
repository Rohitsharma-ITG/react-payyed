import React from 'react'
import { useEffect , useState } from 'react';

function Loader() {
    const [loading, setLoading] = useState(true); 

    useEffect(() => {
      const timer = setTimeout(() => {
        setLoading(false); 
      }, 1000);
    
      return () => clearTimeout(timer);
    }, []); 
    
    if (loading) {
      return (
        <div id="preloader">
          <div data-loader="dual-ring"></div>
        </div>
      );
    } 
    
}



export default Loader