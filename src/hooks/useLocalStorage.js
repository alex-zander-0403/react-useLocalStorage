import { useEffect, useState } from "react";

//
export const useLocalStorage = (key, initValue) => {
  //
  // функция get из localStorage
  const getStoredValue = () => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initValue;
    } catch (error) {
      console.error("Ошибка чтения данных из localStorage", error);
      return initValue;
    }
  };

  // value
  const [storedValue, setStoredValue] = useState(getStoredValue()); //.

  // установка нового имени в state и local
  const setValue = (value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      setStoredValue(value);
    } catch (error) {
      console.error("Ошибка добавления данных в localStorage", error);
    }
  };

  // очистка имени из state и local //.
  const removeValue = () => {
    try {
      localStorage.removeItem(key);
      setStoredValue(initValue);
    } catch (error) {
      console.log("Ошибка удаления данных из localStorage", error);
    }
  };

  //
  // useEffect(() => {
  //   setStoredValue(getStoredValue());
  // }, [key]);

  //
  return [storedValue, setValue, removeValue];
};
