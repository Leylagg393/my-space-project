import "./globals.css";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";


const Layout = ({ children }) => {
  return (
    <>
      <html>
        <body>
          <Navbar />
          <main>{children}</main>
        <Footer/>
        </body>
      </html>
    </>
  );
};
export default Layout;
