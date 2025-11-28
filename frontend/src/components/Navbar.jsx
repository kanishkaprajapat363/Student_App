import React from 'react';
export default function Navbar({user, setUser}){
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  }
  return (
    <nav className="bg-white shadow p-4 mb-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-xl font-bold">Students Notes App</div>
        <div>
          {user ? (
            <div className="flex items-center gap-4">
              <span>{user.name}</span>
              <button onClick={logout} className="bg-red-500 text-white px-3 py-1 rounded">Logout</button>
            </div>
          ) : (
            <span className="text-gray-600">Please login / signup</span>
          )}
        </div>
      </div>
    </nav>
  )
}
