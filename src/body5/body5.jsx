import Body6 from "../body6/body6";
import "./body5.css";

const Body5 = () => {
  return (
    <>
    <div className="cover">
      <div className="textbox">
        <div className="test">
          <img src="FIRE.svg" alt="" className="texfire" />
          <h1> Testimonial </h1>
        </div>
        <h1 className="client">Get to Know Our Clients</h1>
      </div>
      <div className="ceofather">
        <div className="ceo">
          <div className="commabox">
            <img src="comma.svg" alt="" className="comma" />
            <img src="comma.svg" alt="" className="comma" />
          </div>
          <h1 className="like">
            I like getting the SMS & knowing <br /> the jobs done. I often refer
            to it, <br /> “hope you get a ping today!” <br />
            because my product
          </h1>
          <div className="ceomain">
            <img src="ceo.svg" alt="" className="ceoimg" />
            <img src="star.svg" alt="" className="star" />
            <h2 className="name">Mike Torello </h2>
            <h2 className="position"> CEO of Initech </h2>
          </div>
        </div>

        <div className="ceo1">
          <div className="commabox">
            <img src="comma.svg" alt="" className="comma" />
            <img src="comma.svg" alt="" className="comma" />
          </div>
          <h1 className="like1">
            We have successfully <br /> sold digital <br />
            product and have happy with <br /> 
            the results & look forward to <br />
            
            using it again this.
          </h1>
          <div className="ceomain">
            <img src="second man.svg" alt="" className="ceoimg" />
            <img src="star.svg" alt="" className="star" />
            <h2 className="name">Richards Hawkins </h2>
            <h2 className="position1"> Marketing Manager of Upnow </h2>
          </div>
        </div>

        <div className="ceo">
          <div className="commabox">
            <img src="comma.svg" alt="" className="comma" />
            <img src="comma.svg" alt="" className="comma" />
          </div>
          <h1 className="like">
            Design Monks offers producers <br />a cost-effective selling tool. Having the ability to post prices that you want on an exchange visible .
          </h1>
          <div className="ceomain">
            <img src="third man.svg" alt="" className="ceoimg" />
            <img src="star.svg" alt="" className="star" />
            <h2 className="name"> Thomas Magnum </h2>
            <h2 className="position"> Barellon NSW </h2>
          </div>
        </div>
      </div>
      </div>
      <Body6/>
    </>
  );
};
export default Body5;
