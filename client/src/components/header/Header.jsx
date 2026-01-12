import { useState } from "react";
import { navbarContent } from "../../utils/constant/Constant";
import { navbarStyles } from "../../utils/styles/Styles";
import Brand from "./ui/Brand";
import NavList from "./ui/NavList";
import AuthButtons from "./ui/AuthButtons";
import MobileMenuToggle from "./ui/MobileMenuToggle";
import MobileMenu from "./ui/MobileMenu";

const Header = () => {
  const content = navbarContent;
  const styles = navbarStyles;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className={styles.container}>
      <div className={styles.wrapper}>
        <Brand brand={content.brand} styles={styles} />
        <NavList content={content} styles={styles} />
        <AuthButtons content={content} styles={styles} />
        <MobileMenuToggle 
          content={content}
          isOpen={isMobileMenuOpen} 
          toggle={toggleMobileMenu} 
          styles={styles}
        />
      </div>
      {isMobileMenuOpen && <MobileMenu content={content} toggle={toggleMobileMenu} styles={styles} />}
    </nav>
  );
};

export default Header;