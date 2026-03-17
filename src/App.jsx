import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function App() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  // 🔹 READ (GET)
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  // 🔹 CREATE (POST)
  const addUser = (user) => {
    fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    })
      .then((res) => res.json())
      .then((data) => {
        setUsers([...users, { ...data, id: Date.now() }]);
      });
  };

  // 🔹 UPDATE (PUT)
  const updateUser = (updatedUser) => {
    fetch(`${API_URL}/${updatedUser.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedUser),
    })
      .then((res) => res.json())
      .then(() => {
        setUsers(
          users.map((user) =>
            user.id === updatedUser.id ? updatedUser : user,
          ),
        );
        setEditUser(null);
      });
  };

  // 🔹 DELETE
  const deleteUser = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    }).then(() => {
      setUsers(users.filter((user) => user.id !== id));
    });
  };

  return (
    <div className="container">
      <h2>CRUD Operations</h2>

      <UserForm addUser={addUser} editUser={editUser} updateUser={updateUser} />

      <UserTable
        users={users}
        setEditUser={setEditUser}
        deleteUser={deleteUser}
      />
    </div>
  );
}

export default App;
