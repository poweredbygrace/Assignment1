import React from 'react';
import './App.css';

const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      <img 
        src={user.avatar} 
        alt={`${user.first_name} ${user.last_name}`}
        className="user-avatar"
      />
      <div className="user-info">
        <div className="user-name">
          {user.first_name} {user.last_name}
        </div>
        <div className="user-email">
          {user.email}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const users = [
    {
      "id": 7,
      "email": "lindsay.ferguson@reqres.in",
      "first_name": "Lindsay",
      "last_name": "Ferguson",
      "avatar": "https://reqres.in/img/faces/7-image.jpg"
    },
    {
      "id": 8,
      "email": "michael.lawson@reqres.in",
      "first_name": "Michael",
      "last_name": "Lawson",
      "avatar": "https://reqres.in/img/faces/8-image.jpg"
    },
    {
      "id": 11,
      "email": "tobias.funke@reqres.in",
      "first_name": "Tobias",
      "last_name": "Funke",
      "avatar": "https://reqres.in/img/faces/11-image.jpg"
    },
    {
      "id": 10,
      "email": "byron.fields@reqres.in",
      "first_name": "Byron",
      "last_name": "Fields",
      "avatar": "https://reqres.in/img/faces/10-image.jpg"
    },
    {
      "id": 9,
      "email": "george.edwards@reqres.in",
      "first_name": "George",
      "last_name": "Edwards",
      "avatar": "https://reqres.in/img/faces/9-image.jpg"
    },
    {
      "id": 12,
      "email": "rachel.howell@reqres.in",
      "first_name": "Rachel",
      "last_name": "Howell",
      "avatar": "https://reqres.in/img/faces/12-image.jpg"
    }
  ];

  return (
    <div className="app-container">
      <h1 className="app-title">Assignment1</h1>

      <div className="user-grid">
        {users.map(user => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}