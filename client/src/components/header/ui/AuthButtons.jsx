import { Link } from "react-router";

function AuthButtons({content, styles}) {
  return (
    <div className={styles.authButton.container}>
      {content.authButton.map((btn) => {
        const Icon = btn.icon;
        const btnStyle = btn.isBtn === "user" 
          ? styles.authButton.user 
          : styles.authButton.admin;

        return (
          <Link key={btn.id} to={btn.path} className={btnStyle.btn}>
            <Icon className={btnStyle.icon} />
            <span>{btn.text}</span>
          </Link>
        );
      })}
    </div>
  )
}

export default AuthButtons