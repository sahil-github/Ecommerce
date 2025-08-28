import React from 'react';
//import { search } from '../../../Server/routes/products';
//import { search } from '../../../Server/routes/auth';

const Navbar = () => {
  return (
    <>
    <nav style={styles.nav}>
      <div style={styles.logo}>
        ClothesShop
      </div>
      <div>
      <input  type='text' placeholder='Search...'
      style={styles.input}/>
      </div>
      <ul style={styles.items}>
        <li style={styles.item}>Home</li>
        <li style={styles.item}>Product</li>
        <li style={styles.item}>Login</li>
        <li style={styles.item}>Register</li>
      </ul>
    </nav>
    </>
  );
};

const styles = {
  nav: {
    height: '70px',
    backgroundColor: '#333',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 3rem', 
  },
  logo: {
    color: 'white',
    fontSize: '24px',
    fontWeight: 'bold',
  },

  items: {
    listStyle: 'none',
    display: 'flex',
    gap: '4rem',
    margin: 0,
    padding: 0,
  },
  item: {
    color: 'white',
    fontSize: '20px',
    cursor: 'pointer',
  },
  input:{
    padding: "10px",
    borderRadius: "8px",
    border: "2px solid #4CAF50",
    outline: "none",
    fontSize: "16px",
    width: "650px",
  },
};

export default Navbar;
