import Body3 from "../body3/body3";
import "./body2.css";
const Body2 = () => {
  return (
    <>
      <div className="secondpage">
        <div className="featured1">
        <h1 className="featured">
          <img src="FIRE.svg" alt="" /> FEATURED
        </h1>

        <h1 className="one"> ALL THE FEATURES <br /> IN ONE APP</h1>
        <ul>
          <li>
            Get 3% cash back on everyday purchases, 2% on <br /> everything
            else4
          </li>

          <li>
            Extra Spending Power when you have Rewards Checking <br /> through
            Upgrade6
          </li>
        </ul>
        <div className="get">
          <button className="started"> Get Started </button>
          <button className="greenget">&#8599;</button>
        </div>
</div>
        
        <div className="divupdown">

            <img src="downside.svg" alt="" className="upside" />


          <img src="upside.svg" alt="" className="downside" />


          
        </div>
      </div>
      <Body3/>
    </>
  );
};
export default Body2;
