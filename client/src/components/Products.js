import { useNavigate } from 'react-router-dom';
import "../css/Products.css";

const Products = () => {
    const navigate = useNavigate();

    return (
        <div className="products-container">
            <div className="product-item">
                <h3>מטבחים</h3>
                <img
                    src={process.env.PUBLIC_URL + `/תמונות פרויקט/project/p1.jpg`}
                    className="project-image"
                    onClick={() => navigate("מטבחים")}
                    alt="מטבחים"
                />
            </div>
            <div className="product-item">
                <h3>כלים סניטריים</h3>
                <img
                    src={process.env.PUBLIC_URL + `/תמונות פרויקט/project/p2.jpg`}
                    className="project-image"
                    onClick={() => navigate("כלים סניטרים")}
                    alt="כלים סניטריים"
                />
            </div>
            <div className="product-item">
                <h3>ריצוף</h3>
                <img
                    src={process.env.PUBLIC_URL + `/תמונות פרויקט/project/p3.jpg`}
                    className="project-image"
                    onClick={() => navigate("ריצוף")}
                    alt="ריצוף"
                />
            </div>
            <div className="product-item">
                <h3>חדרי אמבטיה</h3>
                <img
                    src={process.env.PUBLIC_URL + `/תמונות פרויקט/project/p4.jpg`}
                    className="project-image"
                    onClick={() => navigate("חדרי אמבטיה")}
                    alt="חדרי אמבטיה"
                />
            </div>
        </div>
    );
};

export default Products;