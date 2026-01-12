import { Menu, X } from "lucide-react"

function MobileMenuToggle({ content, isOpen, toggle, styles }) {
  return (
    <div className="md:hidden" onClick={toggle}>
      {isOpen ? (
        <X className={styles.mobileView} />
      ) : (
        <Menu className={styles.mobileView} />
      )}
    </div>
  )
}

export default MobileMenuToggle