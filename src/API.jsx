import React, { useEffect } from 'react'
import { useState } from 'react' 
import axios from 'axios'
import Cards from './Cards';
function API() {
    const[products , setProduct] = useState([])

    useEffect(()=>{
        axios.get('https://api.escuelajs.co/api/v1/products')
        .then(function (response) {
          // handle success
          console.log(response.data);
          setProduct(response.data)
        })
        .catch(function (error) {
          // handle error
          console.log(error);
        })},[]);


  return (

<>
<section className="text-gray-600 body-font">
  <div className="container px-5 py-24 mx-auto">
    <div className="flex flex-wrap -m-4">
    {
  products.map((data)=>{
  return <Cards key={data.id} items={data}/>
}
)
}
    </div>
  </div>
</section>


</>

    )};

export default API