import Body from "../body1/body1";
import "./header.css";


const Header = () => {
  return (
    <>
      <header>
        <div className="mist1">
          <img
            src="public\upgrade-inc-logo-vector-removebg-preview 1.svg"
            alt=""
          />
          <nav>
            <ul className="navul">
              <li> Personal Loan</li>
              <li> One Card</li>
              <li> Savings </li>
              <li> Checking</li>

              <li> Help</li>
              <button className="signup"> Sign Up</button>
            </ul>
          </nav>
        </div>
        <div className="text">
          <h1 className="trusted">
            <img src="public\FIRE.svg" alt="" /> 100% TRUSTED PLATFORM
          </h1>
          <h1 className="finance">
            Finance with <br /> Security And
          </h1>
          <h1 className="finance1">Flexibility</h1>
        </div>
        <p className="fee">
          no-fee checking account with cash back rewards. <br /> Enjoy fee-free
          banking and earn cash back on your <br /> everyday purchases.
        </p>
        <div className="but1">
          <div className="but">
            <button className="open"> Open account </button>
            <button className="svg"> &#8599;</button>
          </div>
        </div>
        <div className="imagecard">
          <div className="yellgre">
            <div className="green"></div>
            <div className="yellow"> <h1>PP</h1></div>
          </div>
        <div className="phocard">
          <img src="public\phone.png" alt="" className="phone" />
          <img src="public\cardatm.png" alt="" className="card" />
        </div>
         </div>
        <div className="company">

       <img src="public\spherule.svg" alt="" className="spherule" />

   <img src="public\samsung.svg" alt="" className="samsung" />

<img src="public\visa.svg" alt="" className="visa" />

<img src="public\amazon.svg" alt="" className="amazon" />

<img src="public\Paypal.svg" alt="" className="paypal" />

<img src="public\alipay.svg" alt="" className="alipay" />
        </div>
      </header>
      <Body/>

    </>
  );
};

export default Header;
