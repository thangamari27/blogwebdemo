import { footerContent } from "../../utils/constant/Constant";
import { footerstyles } from "../../utils/styles/Styles";

const Footer = () => {
  const Icon = footerContent.icon;

  return (
    <footer className={footerstyles.container}>
      <div className={footerstyles.content}>
        <span className={footerstyles.brand}>
          <Icon className={footerstyles.icon} />
          {footerContent.brand}
        </span>
        <span className="mx-2">©</span>
        <span>{footerContent.copyRight}</span>
      </div>
    </footer>
  );
};

export default Footer;