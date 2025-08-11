import SideBar from "./SideBar/SideBar";
import NavBar from "./Navbar/NavBar";
import Popup from "./Popup/Popup";

const Whiteboarding = () => {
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

export default Whiteboarding;
