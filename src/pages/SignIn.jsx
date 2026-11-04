import { useNavigate } from "react-router-dom";
import milanSignIn from "../assets/ACMilan_Dark_Logo.png";
import { Link } from "react-router-dom";

function SignIn() {
  const navigate = useNavigate();
  return (
    <>
      <div className="form">
        <div className="container">
          <img src={milanSignIn} />
          <form>
            <input type="text" placeholder="Username (Email)" />
            <input type="password" placeholder="Password" />
            <input type="submit" value="LOG IN" />
          </form>
          <Link to="/SignUp" className="link">Not registered? Join us</Link>
        </div>
      </div>
    </>
  );
}

export default SignIn;
