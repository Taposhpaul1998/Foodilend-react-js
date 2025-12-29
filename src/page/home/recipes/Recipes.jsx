import { useState } from 'react';
import { getItem, updateItem } from "../../../utils/localStorage";
import Ads from "../Ads";
import Recipe from "./Recipe";


const ads = {
    img: "assets/Ads.png",
    id: 111,
    type: "ads"
}

export default function Recipes() {

    const [products, setProducts] = useState(getItem('products') || []);

    const slicedProducts = [
        ...products.slice(0, 5),
        ads,
        ...products.slice(5, 8)
    ];


    const upadateFavorite = (id, favorite) => {
        const updatedProduct = updateItem(id, { favorite: !favorite });
        setProducts(updatedProduct);
    };

    return (
        <div className="resipes__wrapper ">
            <div className="container">
                <div className="resipes__title">
                    <div className="section__title section__title--resipes">
                        <h2>Simple and tasty recipes</h2>
                    </div>
                    <div className="section__discription section__discription--resipes">
                        <p>
                            Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod
                            tempor incididunt ut labore et dolore magna aliqut enim ad minim{" "}
                        </p>
                    </div>
                </div>
                <div className="resipes__cards">
                    {
                        slicedProducts?.map((product) => (
                            product?.type === "ads" ? <Ads key={product.id}
                                img={product.img} /> : <Recipe
                                recipe={product}
                                key={product.id}
                                upadateFavorite={upadateFavorite}
                            />
                        ))
                    }

                </div>
            </div>
        </div>
    )
}
