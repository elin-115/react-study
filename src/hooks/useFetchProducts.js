import { useState, useEffect } from "react";

// 데이터를 받아오는 Hook
function useFetchProducts () {
    const [products, setProducts] = useState([]);
    const [isProductsLoading, setIsProductsLoading] = useState(true);
    const [isProductsError, setIsProductsError] = useState(false);

    useEffect(() => {
        async function fetchProducts() {
            try {
                setIsProductsLoading(true);
                const response = await fetch("db.json"); // 배포한 사이트에는 json-server가 없어서 같이 올린 파일을 읽음

                if (!response.ok) {throw new Error();}

                const json = await response.json();

                setProducts(json.products);
                setIsProductsLoading(false);
            } catch {
                setIsProductsError(true);
                setIsProductsLoading(false);
            }
        }
        fetchProducts();
    }, [])

    return {
        products,
        isProductsLoading,
        isProductsError,
    };
}
export default useFetchProducts;