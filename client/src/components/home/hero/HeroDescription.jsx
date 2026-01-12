import React from 'react'

function HeroDescription({content, styles}) {
  return (
    <p className={styles.description}>
        {content.description}
    </p>
  )
}

export default HeroDescription