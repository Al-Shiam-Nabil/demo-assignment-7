import { Suspense } from "react";
import "./App.css";
import Footer from "./Components/Footer";
import MainBox from "./Components/MainBox";
import Navbar from "./Components/Navbar";
import { ToastContainer } from "react-toastify";

const dataFetch = fetch("/data.json").then((res) => res.json());

function App() {
  return (
    <>
      <Navbar></Navbar>

      <Suspense
        fallback={
          <div className="flex justify-center items-center py-[100px] bg-[#f5f5f5]">
            <span className="loading loading-spinner loading-xl"></span>
          </div>
        }
      >
        <MainBox dataFetch={dataFetch}></MainBox>
      </Suspense>

      <Footer></Footer>
      <ToastContainer />
    </>
  );
}

export default App;
