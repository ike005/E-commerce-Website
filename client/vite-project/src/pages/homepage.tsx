import { useEffect, useState } from "react";

type Product = {
    id: number;
    name: string;
    shortDescription: string;
    price: number;
    image: string;
    category: string;
};

const Homepage = () => {
    const [products, setProducts] = useState<Product[]>([]);

    async function fetchData() {
        const response = await fetch("http://localhost:5000/product");
        const data: Product[] = await response.json();
        setProducts(data);
    }

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <>
            <h1>Homepage</h1>

            {products.map((p) => (
                <div key={p.id}>
                    <h2>{p.name}</h2>
                    <p>{p.shortDescription}</p>
                    <h3>${p.price}</h3>
                    <img src={p.image} alt={p.name} width="200" />
                    <p>{p.category}</p>
                </div>
            ))}
        </>
    );
};

export default Homepage;
