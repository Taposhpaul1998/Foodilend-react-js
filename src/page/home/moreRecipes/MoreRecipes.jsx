import { useState } from 'react';
import ResipeCart from "../../../components/resipeCart/ResipeCart";
import { getItem, updateItem } from "../../../utils/localStorage";

export default function MoreRecipes() {

    const [products, setProducts] = useState(getItem('products') || []);

    const upadateFavorite = (id, favorite) => {
        const updatedProduct = updateItem(id, { favorite: !favorite });
        setProducts(updatedProduct);
    };

    return (
        <section className="more__resipes-wrapper ">
            <div className="container ">
                <div className="more__resipes-title flex">
                    <div className="section__title  ">
                        <h2>Try this delicious recipe to make your day</h2>
                    </div>
                    <div className="section__discription more__resipes-discription">
                        <p>
                            Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod
                            tempor incididunt ut labore et dolore magna aliqut enim ad minim{" "}
                        </p>
                    </div>
                </div>
                {/* more resipes cards  */}
                <div className="more__resipes-cards">
                    {
                        products?.slice(0, 8).map((recipe) => (
                            <ResipeCart
                                recipe={recipe}
                                upadateFavorite={upadateFavorite}
                                key={recipe.id}
                            />
                        ))
                    }
                </div>
            </div>
        </section>
    )
}
