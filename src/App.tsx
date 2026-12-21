import { useEffect, FC } from "react";
import { Routes, Route } from "react-router-dom";
import { Main } from "./pages/Main/Main";
import { Favorites } from "./pages/Favorites/Favorites";
import { Header } from "./components/Header/Header";
import { NameTheCountry } from "./pages/NameTheCountry/NameTheCountry";
import { useAppDispatch } from "./store/hooks";
import { fetchCountries } from "./store/middlewareThunk/fetchCountries";
import { Footer } from "./components/Footer/Footer";
import styles from "./App.module.scss";

const App: FC = () => {
  const dispatch = useAppDispatch();

  //Обращение к API, получение данных и диспатчинг их в стор
  useEffect(() => {
    dispatch(fetchCountries());
  }, [dispatch]);

  return (
    <div className={styles.app}>
      <div className={styles.appWrapper}>
        <Header />
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/flagdle" element={<NameTheCountry />} />
        </Routes>
        <Footer />
      </div>
    </div>
  );
};

export default App;
