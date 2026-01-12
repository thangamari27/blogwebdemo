import { NavLink } from "react-router"

function HeroButton({content, styles}) {
  return (
    <NavLink to={content.button.path} className={styles.button}>
      {content.button.text}
    </NavLink>
  )
}

export default HeroButton