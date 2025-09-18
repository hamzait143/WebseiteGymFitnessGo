import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header"; 

// Pages
import HomePage from "./pages/HomePage";
import About from "./pages/About";
import AdminDashboard from "./pages/AdminDashboard";
import CardioView from "./pages/cardio_view";
import ContactPage from "./pages/ContactPage";
import CoursesPage from "./pages/CoursesPage";
import MembershipPlans from "./pages/MembershipPlans";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import SpecialOffers from "./pages/SpecialOffers";
import TrainerProfile from "./pages/TrainerProfile";
import UserAccount from "./pages/UserAccount";
import ChallengePage from "./pages/ChallengePage";
import WeightLiftingCourse from "./pages/WeightLiftingCourse";
import YogaCourse from "./pages/YogaCourse";

function App() {
  return (
   <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/cardio" element={<CardioView />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/classes" element={<CoursesPage />} />
        <Route path="/membership" element={<MembershipPlans />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/special-offers" element={<SpecialOffers />} />
        <Route path="/trainer/:id" element={<TrainerProfile />} />
        <Route path="/user-account" element={<UserAccount />} />
        <Route path="/challenges" element={<ChallengePage />} />
        <Route path="/weight-lifting" element={<WeightLiftingCourse />} />
        <Route path="/yoga" element={<YogaCourse />} />
      </Routes>
      <Footer />
   </>
   
  );
}

export default App;
