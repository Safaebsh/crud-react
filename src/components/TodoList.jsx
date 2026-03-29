import React, { useState, useContext, useEffect } from 'react';
import { TodosContext } from '../contexts/todosContext';
import { v4 as uuidv4 } from 'uuid';

// MUI
import {
  CssBaseline, Box, Container, Card, CardContent,
  Typography, Divider, ToggleButton, ToggleButtonGroup,
  Grid, TextField, Button, Dialog, DialogActions,
  DialogContent, DialogContentText, DialogTitle
} from '@mui/material';

import Todo from './Todo';

export default function TodoList() {
  const { todos, setTodos } = useContext(TodosContext);

  const [alignment, setAlignment] = useState('all');
  const [titleInput, setTitleInput] = useState('');
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [todoToDelete, setTodoToDelete] = useState(null);

  // ✅ FIX localStorage
  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem("todos"));
    if (storageTodos && storageTodos.length > 0) {
      setTodos(storageTodos);
    }
  }, []);

  const handleCheckClick = (id) => {
    const updated = todos.map(t =>
      t.id === id ? { ...t, isCompleted: !t.isCompleted } : t
    );
    setTodos(updated);
    localStorage.setItem("todos", JSON.stringify(updated));
  };

  const handleAddClick = () => {
    if (titleInput.trim() === "") return;

    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      details: "New task",
      isCompleted: false,
    };

    const updated = [...todos, newTodo];
    setTodos(updated);
    localStorage.setItem("todos", JSON.stringify(updated));
    setTitleInput('');
  };

  const filteredTodos = todos.filter(todo => {
    if (alignment === 'all') return true;
    if (alignment === 'succed') return todo.isCompleted;
    if (alignment === 'none') return !todo.isCompleted;
  });

  const handleDelete = (todo) => {
    setTodoToDelete(todo);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    const updated = todos.filter(t => t.id !== todoToDelete.id);
    setTodos(updated);
    localStorage.setItem("todos", JSON.stringify(updated));
    setShowDeleteDialog(false);
  };

  return (
    <>
      <CssBaseline />

      <Dialog open={showDeleteDialog}>
        <DialogTitle>Delete ?</DialogTitle>
        <DialogContent>
          <DialogContentText>Confirm delete</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowDeleteDialog(false)}>Cancel</Button>
          <Button onClick={confirmDelete} color="error">Delete</Button>
        </DialogActions>
      </Dialog>

      <Container>
        <Box sx={{ maxWidth: 700, margin: '20px auto' }}>
          <Card>
            <CardContent>

              <Typography variant="h5">MES REALISATIONS</Typography>
              <Divider sx={{ my: 2 }} />

              <ToggleButtonGroup
                value={alignment}
                exclusive
                onChange={(e, v) => v && setAlignment(v)}
              >
                <ToggleButton value="all">ALL</ToggleButton>
                <ToggleButton value="succed">DONE</ToggleButton>
                <ToggleButton value="none">NOT DONE</ToggleButton>
              </ToggleButtonGroup>

              {filteredTodos.map(t => (
                <Todo
                  key={t.id}
                  todo={t}
                  handleCheckClick={handleCheckClick}
                  onDeleteClick={handleDelete}
                />
              ))}

              <Grid container spacing={2} mt={2}>
                <Grid item xs={8}>
                  <TextField
                    fullWidth
                    value={titleInput}
                    onChange={(e) => setTitleInput(e.target.value)}
                  />
                </Grid>
                <Grid item xs={4}>
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={handleAddClick}
                    disabled={titleInput.trim() === ""}
                  >
                    ADD
                  </Button>
                </Grid>
              </Grid>

            </CardContent>
          </Card>
        </Box>
      </Container>
    </>
  );
}