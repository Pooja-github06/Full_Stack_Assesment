import { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";

import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";

import { getUsers, addUser, deleteUser } from "./axios/api";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const response = await getUsers();
      setUsers(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleAddUser = async (user) => {
    try {
      await addUser(user);
      loadUsers();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      await deleteUser(id);
      loadUsers();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography variant="h4" align="center" gutterBottom>
        User Management System
      </Typography>

      <UserForm addUser={handleAddUser} />

      <UserTable users={users} deleteUser={handleDeleteUser} />
    </Container>
  );
}

export default App;
