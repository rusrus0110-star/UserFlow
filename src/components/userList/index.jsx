import { useSelector } from "react-redux";
import UserItem from "../userItem/index.jsx";
import styles from "./style.module.css";

export default function UserList() {
  const users = useSelector((state) => state.users);
  const filter = useSelector((state) => state.filter);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <div className={styles.userListContainer}>
      {filteredUsers.length > 0 ? (
        filteredUsers.map((user) => <UserItem key={user.id} user={user} />)
      ) : (
        <p className={styles.noResults}>No users found</p>
      )}
    </div>
  );
}
