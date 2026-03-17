function UserRow({ user, setEditUser, deleteUser }) {
  return (
    <tr>
      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>
        <button onClick={() => setEditUser(user)}>Edit</button>
        <button onClick={() => deleteUser(user.id)}>Delete</button>
      </td>
    </tr>
  );
}

export default UserRow;
