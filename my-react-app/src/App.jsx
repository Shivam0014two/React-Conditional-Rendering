import './App.css'

import 'bootstrap/dist/css/bootstrap.min.css';
import Listgroup from './Components/Listgroup';
import Greet from './Components/Greet';
import StudentList from './Components/StudentList';
import LoginMessage from './Components/LoginMessage';
import AttendanceList from './Components/AttendanceList';

function App() {
  return (
    <>
      <h1>hello world</h1>
      <Listgroup></Listgroup>
      <Greet name="rahul" city="pune" role="dev"/>
        <Greet name="Aditya" city="mumbai" role="intern" />
        <Greet name="Shivam" city="Satara" role="dev"  />
        <StudentList></StudentList>
        <LoginMessage></LoginMessage>
        <AttendanceList></AttendanceList>
    </>
    
  );
}

export default App;