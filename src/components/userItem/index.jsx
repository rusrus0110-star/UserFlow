import styles from "./style.module.css";

const UserItem = ({ user }) => {
  return (
    <div className={styles.userItem}>
      <span className={styles.userName}>{user.name}</span>
    </div>
  );
};

export default UserItem;
