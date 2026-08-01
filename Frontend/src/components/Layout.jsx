import Sidebar from "./Sidebar";
import "./Layout.css";

function Layout({ children }) {
  return (
    <>
      <Sidebar />

      <div className="main-content">
        {children}
      </div>
    </>
  );
}

export default Layout;