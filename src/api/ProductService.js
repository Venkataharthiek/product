const createProductService = () => {

  let cache = null;
  let lastFetchTime = null;
  let fetchCount = 0;

  const getProducts = async () => {

    fetchCount++;

    if(cache){
      console.log("Returning from cache");
      return Promise.resolve(cache);
    }

    console.log("Fetching from API, attempt:", fetchCount);

    const res = await fetch("https://dummyjson.com/products")
      .then(r => r.json());   // promise chain included

    cache = res.products;
    lastFetchTime = Date.now();

    return cache;
  };

  const getInfo = () => ({ lastFetchTime, fetchCount });

  return { getProducts, getInfo };
};

export const productService = createProductService();
