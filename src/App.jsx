import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar/Navbar.jsx";
import Account from "./pages/Account.jsx";
import Database from "./pages/Database.jsx";
import FoundItemSubmission from "./pages/FoundItemSubmission.jsx";
import Help from "./pages/Help.jsx";
import Judge from "./pages/Judge.jsx";
import LostItemSubmission from "./pages/LostItemSubmission.jsx";
import Notification from "./pages/Notification.jsx";
import UsersItem from "./pages/UsersItem.jsx";
import Home from "./pages/Home.jsx";
import Footnote from "./footnote/Footnote.jsx";
import NotFound from "./pages/NotFound.jsx";
import SignIn from "./pages/SignIn.jsx";
import SignUp from "./pages/SignUp.jsx";
import Test from "./pages/Test.jsx";
import ItemDetail from "./pages/itemDetail.jsx";
import "./styles/Navbar.css";
import "./styles/home.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/account" element={<Account />} />
          <Route path="/database" element={<Database />} />
          <Route path="/bike/:id" element={<ItemDetail />} />
          <Route path="/found-item-submission" element={<FoundItemSubmission />} />
          <Route path="/help" element={<Help />} />
          <Route path="/judge" element={<Judge />} />
          <Route path="/lost-item-submission" element={<LostItemSubmission />} />
          <Route path="/notification" element={<Notification />} />
          <Route path="/users-item" element={<UsersItem />} />
          
          <Route path="/test" element={<Test />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footnote />
      </BrowserRouter>
    </>
  );
}

export default App;
