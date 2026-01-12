import { NavLink } from "react-router";
import IconComponent from "../../common/IconComponent";

function NavList({content, styles}) {
  return (
    <ul className={styles.navList.container}>
      {content.navlist.map((item) => {
        return (
          <li key={item.id}>
            <NavLink to={item.path} className={styles.navList.wrapper}>
              <IconComponent Icon={item.icon} styles={styles.navList.icon} />
              <span>{item.name}</span>
            </NavLink>
          </li>
        );
      })}
    </ul>
  )
}

export default NavList