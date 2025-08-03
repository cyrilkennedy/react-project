import Body5 from "../body5/body5";
import "./body4.css";

const Body4 = () => {
  return (
    <>
      <div className="services">
        <div className="serhel">
          <div className="serhel1">
            <h2 className="sertext">
              {" "}
              <img src="FIRE.svg" alt="" /> SERVICES{" "}
            </h2>
          </div>
          <div className="help11">
          <h1 className="help22">
            Can Help You Achieve <br /> Financial Success
          </h1>
          </div>
        </div>

        <div className="visa1">
          <div className="imgmock">
            <img src="visau.svg" alt="" className="visau" />

            <img src="eur.svg" alt="" className="eur" />
          </div>
          <div className="transfer">
            <div className="transferimg">
              <img src="dollar.svg" alt="" className="dollar" />
              <img src="world.svg" alt="" className="world" />
            </div>
            <h1>
              Transfers across the <br /> globe are free
            </h1>
          </div>
        </div>
      </div>
      <div className="creper">
        <div className="create">
          <div className="custom">
            <img src="uptrain.svg" alt="" className="flow" />

            <img src="chart.svg" alt="" className="bar" />
          </div>

          <h1 className="that">
            Create A Card That <br />
            Is Unique And Customized
          </h1>
          <p className="range">
            we offer a comprehensive range of innovative financial <br />{" "}
            services tailored to meet your needs. Our services include <br />{" "}
            High-Yield Savings Accounts.
          </p>

          <img src="Home V-1 1.svg" alt="" className="tom" />
        </div>
        <div className="create1">
          <div className="custom">
            <img src="setting.svg" alt="" className="settings" />
          </div>

          <h1 className="that">
            Personalized Insights <br /> And Financial Goals
          </h1>
          <p className="range">
            savings accounts that offer competitive interest rates and <br />{" "}
            flexible deposit options. Investment Invest wisely with our <br />{" "}
            personalized.Our services include High-Yield Savings .
          </p>

          <img src="Dashboard 2.svg" alt="" className="dash" />

          <img src="number.svg" alt="" className="number" />
        </div>
      </div>
      <div className="boxline">
        <div className="box12">
          <h1 className="deication">
            100% <br />
            Dedication
          </h1>
          <p className="offer">
            we offer a comprehensive range of <br /> innovative financial
            services tailored <br /> to meet your needs.
          </p>
        </div>

        <div className="box21">
          <img src="public\dollar2.svg" alt="" className="dollar2" />
          <h1>
            Hold money in <br />
            30+ currencies
          </h1>

          <img
            src="public\Expense Details V-1 1 (1).svg"
            alt=""
            className="details"
          />
        </div>

        <div className="box31">
          <h1>
            Visit Our <br />
            Services page
          </h1>
        </div>
      </div>
      <div className="more">
      
      <button className="getting1">View More</button>

      <button className="arrow1">&#8599;</button>
      </div>
      <Body5 />
    </>
    
  );
};
export default Body4;
