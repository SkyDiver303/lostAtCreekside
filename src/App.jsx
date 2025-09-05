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
import ProtectedRoute from "./pages/ProtectedRoute.jsx";
import Unauthorized from "./pages/unauthorized.jsx";
import Admin from "./pages/Admin.jsx";
import AdminProtectedRoute from "./pages/AdminProtectedRoute.jsx";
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
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="/help" element={<Help />} />
          <Route path="/judge" element={<Judge />} />
          <Route element={<ProtectedRoute />}>
            {/* Protected routes go here */}
            <Route path="/account" element={<Account />} />
            <Route path="/database" element={<Database />} />
            <Route path="/item/:id" element={<ItemDetail />} />
            <Route path="/users-items" element={<UsersItem />} />
            <Route path="/lost-item-submission" element={<LostItemSubmission />} />
            <Route path="/notification" element={<Notification />} />
            <Route path="/found-item-submission" element={<FoundItemSubmission />} /> 
            <Route element={<AdminProtectedRoute />}>
              <Route path="/admin" element={<Admin />} />
            </Route>
          </Route>
          <Route path="/test" element={<Test />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footnote />
      </BrowserRouter>
    </>
  );
}

export default App;
