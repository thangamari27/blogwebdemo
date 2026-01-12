import IconComponent from "../../common/IconComponent";
import { Link } from "react-router";

function MobileMenu({content, toggle, styles}) {
  return (
    <div className={styles.mobileMenu.container}>
      <ul className="space-y-3">
        {content.navlist.map((item) => {
          return (
            <li key={item.id}>
              <Link 
                to={item.path} 
                className={styles.mobileMenu.link}
                onClick={toggle}
              >
                <IconComponent Icon={item.icon}  />
                <span>{item.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className={styles.mobileMenu.auth}>
        {content.authButton.map((btn) => {
          const Icon = btn.icon;
          const btnStyle = btn.isBtn === "user" 
            ? "flex gap-2 items-center justify-center border-2 border-orange-500 text-orange-500 rounded px-4 py-2"
            : "flex gap-2 items-center justify-center bg-orange-500 text-white rounded px-4 py-2";

          return (
            <Link 
              key={btn.id} 
              to={btn.path} 
              className={btnStyle}
              onClick={toggle}
            >
              <Icon className="w-4 h-4" />
              <span>{btn.text}</span>
            </Link>
          );
        })}
      </div>
    </div>
  )
}

export default MobileMenu