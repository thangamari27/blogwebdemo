

function BlogHeader({content, styles}) {
  return (
    <div className={styles.header.container}>
      <span className={styles.header.badge}>
        {content.badge}
      </span>
      <h2 className={styles.header.title}>
        {content.title}
      </h2>
      <p className={styles.header.description}>
        {content.description}
      </p>
    </div>
  )
}

export default BlogHeader