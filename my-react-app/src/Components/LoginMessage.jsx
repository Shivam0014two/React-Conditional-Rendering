
function LoginMessage() {
  const isLoggedIn = true; // try changing to false

  return (
    <div>
      {isLoggedIn ? "Welcome User" : "Please Login"}
    </div>
  );
}

export default LoginMessage;