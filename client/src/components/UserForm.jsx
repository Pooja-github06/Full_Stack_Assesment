import { useState } from "react";
import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Stack,
} from "@mui/material";

function UserForm({ addUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    if (!name || !email) return;

    addUser({
      id: Date.now(),
      name,
      email,
    });

    setName("");
    setEmail("");
  };

  return (
    <Card sx={{ mb: 4 }}>
      <CardContent>
        <Typography variant="h6">Add User</Typography>

        <Stack spacing={2} mt={2}>
          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <TextField
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Button variant="contained" onClick={handleSubmit}>
            Add User
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default UserForm;
