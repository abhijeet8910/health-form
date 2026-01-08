import { useEffect, useState } from "react"


const ReactQuery = () => {
    const [product, setProduct] = useState([]);


    useEffect(() => {
        fetchProduct();
    }, []);
    const fetchProduct = async () => {
        try {
            const response = await fetch("https://fakestoreapi.com/products");
            const data = await response.json();
            setProduct(data);
            console.log(data);
        } catch (error) {
            console.log(error);
            
        }
    }
  return (
    <div>
      {product.map((index) => (
        // <p key={product.id}>{product.title}</p>
        <p>{}</p>
      ))}
    </div>
  )
}

export default ReactQuery
