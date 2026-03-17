import UserRow from "./UserRow";

function UserTable({ users, setEditUser, deleteUser }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {users.map((user) => (
          <UserRow
            key={user.id}
            user={user}
            setEditUser={setEditUser}
            deleteUser={deleteUser}
          />
        ))}
      </tbody>
    </table>
  );
}

export default UserTable;
