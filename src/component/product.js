import one from "../assets/images/l1.jpeg"
import two from "../assets/images/l2.jpeg"
import three from "../assets/images/l3.jpeg"


function Product(){
    return(
        <div className="product" id="product">
            <div className="product__list">
                <img src={one} alt="l1"></img>
                <h4>Floral Bouquet</h4>
                <p>right, lush garden, dew-kissed petals.</p>

            </div>
             <div className="product__list">
                <img src={two} alt="l2"></img>
                <h4>Floral Bouquet</h4>
                <p>right, lush garden, dew-kissed petals.</p>

            </div>
             <div className="product__list">
                <img src={three} alt="l3"></img>
                <h4>Floral Bouquet</h4>
                <p>right, lush garden, dew-kissed petals.</p>

            </div>
        </div>
    )
}

export default Product