import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const lightTheme = {
  background: '#fff',
  text: '#222',
  inputBackground: '#f5f5f5',
  border: '#ccc',
  placeholder: '#999',
  accent: '#007AFF',
  buttonText: '#fff',
};

export const darkTheme = {
  background: '#121212',
  text: '#fff',
  inputBackground: '#1f1f1f',
  border: '#333',
  placeholder: '#aaa',
  accent: '#4C9EEB',
  buttonText: '#fff',
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(lightTheme);
  const toggleTheme = () => {
    setTheme(theme === lightTheme ? darkTheme : lightTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);