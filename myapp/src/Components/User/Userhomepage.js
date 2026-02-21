import React, { useState, useEffect } from 'react';
import '../Assets/Styles/Userhomepage.css';
import { useNavigate } from 'react-router-dom';
import Usernavbar from './Usernavbar';
import Userfooter from './Userfooter';
import Userviewallblog from './Userviewallblog';

function Userhomepage() {
  const [loggedInUser, setLoggedInUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem('loggedInUser');
    if (user) {
      // if stored as string → JSON.parse
      try {
        setLoggedInUser(JSON.parse(user));
      } catch {
        setLoggedInUser(user); // fallback if it's just a plain string
      }
    } else {
      setLoggedInUser(null);
    }
  }, []);

  return (
    <>
      <Usernavbar />
      <div className="home-page text-center py-5">
        <h1 className="display-4 mb-3">
          Welcome{' '}
          {loggedInUser ? (
            <span className="text-success">{loggedInUser?.username || loggedInUser}</span>
          ) : (
            <span className="text-danger">Guest</span>
          )}{' '}
          to <span className="text-primary">Tech Blog!</span>
        </h1>
        <p className="lead text-muted mb-4">
          Your source for the latest in web development and technology.
        </p>
      </div>

      {/* Show blogs only if user is logged in */}
      {loggedInUser && <Userviewallblog showNavbar={false} />}

    </>
  );
}

export default Userhomepage;
