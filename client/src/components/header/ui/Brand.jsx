import { NavLink } from 'react-router'
import IconComponent from '../../common/IconComponent'

function Brand({brand, styles}) {
  return (
    <NavLink to={brand.path} className={styles.brand.wrapper}>
      <IconComponent Icon={brand.logo} styles={styles.brand} />
      <span className={styles.brand.title}>{brand.title}</span>
    </NavLink>
  )
}

export default Brand