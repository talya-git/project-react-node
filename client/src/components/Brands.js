import '../css/Brands.css';

const Brands=()=>{
    const arrImageBrands=[]
    for (let i = 1; i <= 33; i++) {
        arrImageBrands.push(
          <img
            src={`${process.env.PUBLIC_URL}/תמונות פרויקט/Brands/b${i}.png`}
            className="brands-image"
          />
        );
      }
    
      return (
      <div className="all-image-brands">{arrImageBrands}</div>
    )}
    export default Brands