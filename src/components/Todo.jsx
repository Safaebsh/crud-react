import React, { useState, useContext } from 'react';
import { TodosContext } from '../contexts/todosContext';

// MUI
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import CheckIcon from '@mui/icons-material/Check';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

// ✅ IMPORT MANQUANT
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';

export default function Todo({ todo, handleCheckClick, onDeleteClick }) {
  const { todos, setTodos } = useContext(TodosContext);

  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [updatedTitle, setUpdatedTitle] = useState(todo.title);
  const [updatedDetails, setUpdatedDetails] = useState(todo.details);

  const handleConfirmUpdate = () => {
    const updatedTodos = todos.map((t) =>
      t.id === todo.id
        ? { ...t, title: updatedTitle, details: updatedDetails }
        : t
    );

    setTodos(updatedTodos);
    localStorage.setItem('todos', JSON.stringify(updatedTodos));
    setShowUpdateDialog(false);
  };

  return (
    <>
      <Dialog open={showUpdateDialog} onClose={() => setShowUpdateDialog(false)}>
        <DialogTitle>Update your Todo</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            value={updatedTitle}
            onChange={(e) => setUpdatedTitle(e.target.value)}
          />
          <TextField
            fullWidth
            value={updatedDetails}
            onChange={(e) => setUpdatedDetails(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowUpdateDialog(false)}>Cancel</Button>
          <Button onClick={handleConfirmUpdate}>Update</Button>
        </DialogActions>
      </Dialog>

     <Card
  variant="outlined"
  sx={{
    mt: 2,
    background: '#283593',
    color: 'white',
    transition: 'all 0.3s',
    '&:hover': {
      transform: 'scale(1.02)',
      boxShadow: '0px 7px 7px rgba(0,0,0,0.6)',
    },
  }}
>
        <CardContent>
          <Grid container>
           <Grid
  item
  xs={4}
  sx={{
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 1,
  }}
>
              <Typography variant="h5">{todo.title}</Typography>
              <Typography>{todo.details}</Typography>
            </Grid>

            <Grid item xs={4}>
              <IconButton
  onClick={() => handleCheckClick(todo.id)}
  sx={{
    color: todo.isCompleted ? 'white' : '#4caf50',
    background: todo.isCompleted ? '#4caf50' : 'white',
    border: '2px solid #4caf50',
    '&:hover': {
      backgroundColor: '#4caf50',
      color: 'white',
    },
  }}
>
  <CheckIcon />
</IconButton>

            <IconButton
  onClick={() => setShowUpdateDialog(true)}
  sx={{
    color: '#2196f3',
    background: 'white',
    border: '2px solid #2196f3',
    '&:hover': {
      backgroundColor: '#2196f3',
      color: 'white',
    },
  }}
>
  <EditIcon />
</IconButton>

              {/* ✅ DELETE FIX */}
              <IconButton
  onClick={() => onDeleteClick(todo)}
  sx={{
    color: '#f44336',
    background: 'white',
    border: '2px solid #f44336',
    '&:hover': {
      backgroundColor: '#f44336',
      color: 'white',
    },
  }}
>
  <DeleteIcon />
</IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}