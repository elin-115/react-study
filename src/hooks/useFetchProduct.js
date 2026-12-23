import { useState, useEffect } from "react";

function useFetchProduct(productId) {
    const [product, setProduct] = useState(null);
    const [isProductLoading, setIsProductLoading] = useState(true);
    const [isProductError, setIsProductError] = useState(false);

    useEffect(() => {
        async function fetchProduct() {
            try {
                setIsProductLoading(true);
                const response = await fetch("db.json");

                if (!response.ok) {throw new Error();}

                const { products, reviews } = await response.json();
                const found = products.find(({ id }) => id === productId);

                if (!found) {throw new Error();}

                setProduct({ ...found, reviews: reviews.filter((review) => review.productId === productId) }); // 상품 상세정보를 set
                setIsProductLoading(false);
            } catch {
                setIsProductError(true);
                setIsProductLoading(false);
            }
        }
        fetchProduct();
    }, [productId])

    return {
        product,
        isProductLoading,
        isProductError,
    };

}
export default useFetchProduct;