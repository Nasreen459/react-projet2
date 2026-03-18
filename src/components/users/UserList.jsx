function UserList({ users, deleteUser, setEditUser, sortType, setSortType }) {

  const sortedUsers = [...users].sort((a, b) => {
    if (sortType === "name") return a.name.localeCompare(b.name);
    if (sortType === "email") return a.email.localeCompare(b.email);
    return 0;
  });

  if (users.length === 0) {
    return <p className="noUser">No users found</p>;
  }

  return (
    <div>

      {/* Sorting Buttons */}
      <button className="sortBtn" onClick={() => setSortType("name")}>
        Sort by Name
      </button>

      <button className="sortBtn" onClick={() => setSortType("email")}>
        Sort by Email
      </button>

      {/* User List */}
      {sortedUsers.map((user) => (
        <div key={user.id} className="userCard">

          <p className="userInfo">
            {user.name} - {user.email}
          </p>

          <div>
            <button
              className="editBtn"
              onClick={() => setEditUser(user)}
            >
              Edit
            </button>

            <button
              className="deleteBtn"
              onClick={() => deleteUser(user.id)}
            >
              Delete
            </button>
          </div>

        </div>
      ))}

    </div>
  );
}

export default UserList;