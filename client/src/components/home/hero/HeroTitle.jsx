import React from 'react'

function HeroTitle({content, styles}) {
  return (
    <h1 className={styles.title}>
        {content.title}
    </h1>
  )
}

export default HeroTitle