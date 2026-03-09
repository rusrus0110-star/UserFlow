import { useSelector, useDispatch } from "react-redux";
import { setFilter } from "../../redux/actions";
import styles from "./style.module.css";

export default function Filter() {
  const filter = useSelector((state) => state.filter);
  const dispatch = useDispatch();

  const handleChange = (e) => {
    dispatch(setFilter(e.target.value));
  };

  return (
    <div className={styles.filterContainer}>
      <input
        type="text"
        placeholder="Search by name..."
        value={filter}
        onChange={handleChange}
        className={styles.filterInput}
      />
    </div>
  );
}
