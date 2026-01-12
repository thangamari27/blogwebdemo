import React from 'react'

function HeroBadge({content, styles}) {
  return (
    <div className={styles.badge}>
        <span className={styles.badgeText}>{content.badge}</span>
    </div>
  )
}

export default HeroBadge