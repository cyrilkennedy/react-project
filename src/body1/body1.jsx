import Body2 from "../body2/body2";
import "./body1.css";

const Body = () => {
  return (
    <>
      <div className="about">
        <div className="ashbox">
          <img src="chart1.svg" alt="" className="chart1" />
        </div>

        <div className="aboutmain">
          <h1 className="aboutus">
            <img src="FIRE.svg" alt="" /> ABOUT US
          </h1>
        </div>
        <div className="all1">
          <h1 className="all">
            ALL YOUR MONEY <br /> NEEDS IN ONE APP
          </h1>
        </div>
        <div className="ruler">
          <div className="rulerinside"> </div>
        </div>
        <div className="box">
          <div className="box1">
            <h1>Expenses Tracker </h1>
            <h2>
              Our comprehensive selection of medications, <br />
              supplements, and healthcare products .
            </h2>
          </div>
          <div className="box2">
            <h1>Crypto Connection </h1>
            <h2>
              From advanced imaging technology such as MRI <br /> and CT
              scanners to precision surgical tools.
            </h2>
          </div>
          <div className="box2">
            <h1>Automated Invoicing </h1>
            <h2>
              We're committed to leveraging the latest <br />
              innovations in medical technology.
            </h2>
          </div>
        </div>
      </div>
      <Body2 />
    </>
  );
};
export default Body;
