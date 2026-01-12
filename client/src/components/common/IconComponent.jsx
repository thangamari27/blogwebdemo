import React from 'react'

function IconComponent({ Icon, styles='w-4 h-4'}) {
  return (
    <span className={styles.icon}>
        <Icon />
    </span>
  )
}

export default IconComponent