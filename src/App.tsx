import { Routes, Route } from "react-router";
import Home from "./Page/Home/Home";
import LoginPage from "./Page/Login/Login";
import SignUpPage from "./Page/Signup/Signup";
import VotingPage from "./Page/Voting/VotingPage";
import ListFormaturPage from "./Page/ListFormatur/ListFormatur";
import HelpPage from "./Page/Help/Help";
import "./../global.css";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/Signup" element={<SignUpPage/>}/>
      <Route path="/login" element={<LoginPage/>}/>
      <Route path="/Voting" element={<VotingPage/>}/>
      <Route path="/ListFormatur" element={<ListFormaturPage/>}/>
      <Route path="/Help" element={<HelpPage/>}/>
    </Routes>
  );
};

export default App;
