import React from 'react';
import wallet from './svg/wallet.svg';

const Navbar = ({ onAddTransaction }) => {
  return (
    <nav className='navbar'>
      <div className='container-fluid'>
        <a className='navbar-brand text-black' href='/'>
          <img className='img-fluid' style={{ width: '1.25em' }} src={wallet} alt="Wallet" />
          Expense Pilot
        </a>
        <button className='btn btn-outline-light me-2' onClick={onAddTransaction}>
          <i className="bi bi-plus-lg me-2"></i>Add Transaction
        </button>
      </div>
    </nav>
  );
};

export default Navbar;