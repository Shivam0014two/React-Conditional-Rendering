// src/Components/Greet.jsx
function Greet(props) {
  return (
    <>
      <h2>Hello {props.name}</h2>
      <p>City: {props.city}</p>
      <p>Role: {props.role}</p>
    </>
  );
}

export default Greet;