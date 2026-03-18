import { useState } from "react";
import useUsers from "../hooks/useUsers";
import Loader from "../components/common/Loader";
import SearchBar from "../components/users/SearchBar";
import UserForm from "../components/users/UserForm";
import UserList from "../components/users/UserList";
import Pagination from "../components/users/Pagination";

function UsersPage() {
  const { users, setUsers, loading } = useUsers();

  const [search, setSearch] = useState("");
  const [editUser, setEditUser] = useState(null);
  const [page, setPage] = useState(1);
  const [sortType, setSortType] = useState("");

  const addUser = (user) => setUsers([...users, user]);

  const deleteUser = (id) =>
    setUsers(users.filter((user) => user.id !== id));

  const updateUser = (updated) =>
    setUsers(users.map((u) => (u.id === updated.id ? updated : u)));

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const start = (page - 1) * 5;
  const paginatedUsers = filtered.slice(start, start + 5);

  if (loading) return <Loader />;

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Management</h2>

      <SearchBar setSearch={setSearch} />

      <UserForm addUser={addUser} editUser={editUser} updateUser={updateUser} />

      <UserList
        users={paginatedUsers}
        deleteUser={deleteUser}
        setEditUser={setEditUser}
        sortType={sortType}
        setSortType={setSortType}
      />

      <Pagination total={filtered.length} currentPage={page} setPage={setPage} />
    </div>
  );
}

export default UsersPage;