import { useState, ChangeEvent, useEffect, FC } from "react";
import { CircularProgress, TextField } from "@mui/material";
import { useAppSelector } from "../../store/hooks";
import { Pagination } from "../../components/Pagination/Pagination";
import { TextfieldStyles } from "../../components/TextFieldStyles/TextFieldStyles";
import styles from "./Main.module.scss";

export const Main: FC = () => {
  const [inputValue, setInputValue] = useState<string>("");
  const countries = useAppSelector((state) => state.countriesList.countries);
  const favorites = useAppSelector((state) => state.countriesList.favorites);
  const err = useAppSelector((state) => state.countriesList.error);
  const loading = useAppSelector((state) => state.countriesList.loading);

  //Обновления localstorage всяккий раз, когда меняется состояние избранного
  useEffect(() => {
    localStorage.setItem("element", JSON.stringify(favorites));
  }, [favorites]);

  //Фильтрация массива
  const filtered = countries.filter((el) =>
    el.name.common
      .toLowerCase()
      .includes(inputValue && inputValue.toLowerCase())
  );

  // Получение данных с инпута
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <main className={styles.main}>
      <section className={styles.pageIntro}>
        <div>
          <span className={styles.eyebrow}>Explore the world</span>
          <h1>Countries</h1>
        </div>
        <div className={styles.searchInput}>
          <TextField
            label="Search country"
            variant="outlined"
            onChange={handleChange}
            sx={TextfieldStyles}
            value={inputValue}
            autoComplete="off"
          />
        </div>
      </section>
      <section className={styles.mainSection}>
        {err && <h2>{err}</h2>}
        {loading && (
          <div className={styles.loader}>
            <CircularProgress size="10rem" />
          </div>
        )}
        <Pagination filtered={filtered} />
      </section>
    </main>
  );
};
