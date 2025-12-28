import Style from "./Footer.module.css";
import img from "../../assets/logo-BfNap0Pe.png";
import { Link } from "react-router-dom";
function Footer() {
  return (
    <>
      <div className="footer relative bottom-0 right-0 left-0 p-5 z-50 bg-white">
        <div className="container w-[65%] mx-auto">
          <div className="top-footer flex justify-between items-center border-b py-5 border-b-gray-400/30 border-solid ">
            <div className="left flex items-center gap-1">
              <Link
                className="flex items-center"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                to={""}
              >
                <img className="w-15" src={img} alt="" />
                <p className="font-bold text-2xl ml-1">Recipe</p>
              </Link>
            </div>
            <div className="right font-bold text-2xl text-[#1D4ED8]">Route</div>
          </div>
          <div className="bottom text-center p-5">
            <p className="text-[#7E7280] text-[14px]">
              © 2025 Nagy Osama™. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
