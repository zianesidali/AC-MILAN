import milanSignIn from "../assets/ACMilan_Dark_Logo.png";

function SignUp() {
  return (
    <>
      <div className="form">
        <div className="container">
          <img src={milanSignIn} />
          <form>
            <input type="email" placeholder="Email" />
            <input type="text" placeholder="Username" />
            <input type="password" placeholder="Password" />
            <input type="submit" value="SIGN UP" />
          </form>
        </div>
      </div>
    </>
  );
}

export default SignUp;
