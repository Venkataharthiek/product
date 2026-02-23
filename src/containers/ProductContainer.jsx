import React, { useEffect, useRef, useState } from "react";
import { productService } from "../api/productService";
import ProductList from "../components/ProductList";
import ProductSkeleton from "../components/productSkeleton";

const ProductContainer = () => {

  const [products,setProducts] = useState([]);
  const [loading,setLoading] = useState(true);

  // prevents race conditions + stale responses
  const requestIdRef = useRef(0);

  const loadProducts = async () => {

    const requestId = ++requestIdRef.current;
    setLoading(true);

    try{
      const data = await productService.getProducts();

      if(requestId !== requestIdRef.current) return;

      setProducts(data);

    }catch(e){
      console.error(e);
    }finally{
      if(requestId === requestIdRef.current)
        setLoading(false);
    }
  };

  useEffect(()=>{
    loadProducts();
  },[]);

  return (
    <div className="container">
      <h2>Product Listing</h2>

      <button onClick={loadProducts}>Refresh Products</button>

      {loading
        ? <ProductSkeleton/>
        : <ProductList products={products}/>
      }
    </div>
  );
};

export default ProductContainer;
