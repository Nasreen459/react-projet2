import { useState, useEffect } from "react";

function UserForm({ addUser, editUser, updateUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (editUser) {
      setName(editUser.name);
      setEmail(editUser.email);
    }
  }, [editUser]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email) {
      alert("All fields required");
      return;
    }

    if (!email.includes("@")) {
      alert("Invalid email");
      return;
    }

    const newUser = { id: Date.now(), name, email };

    if (editUser) {
      updateUser({ ...editUser, name, email });
    } else {
      addUser(newUser);
    }

    setName("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <button type="submit">{editUser ? "Update" : "Add"}</button>
    </form>
  );
}

export default UserForm;