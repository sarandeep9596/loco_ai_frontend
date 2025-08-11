import SideBar from "./SideBar/SideBar";
import NavBar from "./Navbar/NavBar";
import Popup from "./Popup/Popup";

const Research = () => {
  return (
    <div
      style={{ height: "100vh", width: "100vw", backgroundColor: "#191919" }}
    >
      <SideBar />
      <Popup />
      <NavBar />
    </div>
  );
};

export default Research;
