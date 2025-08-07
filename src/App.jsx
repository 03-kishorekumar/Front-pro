import styles from './App.module.css';
import React from 'react';
import Login from './components/Login';


function App() {
  return (
     <div className={styles.container}>
  <Login />
</div>

  );
}

export default App;
