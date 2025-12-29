import { Link } from 'react-router-dom';
import CategorysSlider from "./CategorysSlider";

export default function Categorys() {
    return (
        <div className="categories__wrapper ">
            <div className="container categories__wrapper--container">
                <div className="categories__title flex">
                    <div className="section__title ">
                        <h2>categories</h2>
                    </div>
                    <Link className="view__categories" to="/resipes">
                        View All Categories
                    </Link>
                </div>
                <CategorysSlider />
            </div>
        </div>
    )
}
