import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import ModeEditOutlinedIcon from '@mui/icons-material/ModeEditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import CheckOutlinedIcon from '@mui/icons-material/CheckOutlined';
import { TodoContext } from './TodoContext';
import { useContext } from 'react';
import {useSnackBar} from "./SnackBarContext";

import * as React from 'react';
import "./App.css";




function Todo({todo, handleClickOpen, handleClickDelete}) {

  let {handleOpenSnack} = useSnackBar();



  let {Alltodos,setAllTodos} = useContext(TodoContext);




  function handleCmpletedChange(){
      let newTodo = Alltodos.map(t=>{
        if(todo.id === t.id){
          return {...t,completed:!t.completed}
        }else{
          return t
        }
      })
      setAllTodos([...newTodo])
      localStorage.setItem("itemsAll",JSON.stringify(newTodo))
      handleOpenSnack( todo.completed? "تم الغاء انهاء المهمه" : "    تم إنجاز المهمة بنجاح  ✔️")
  }


  return (
        <Box sx={{ flexGrow: 1 }}>
      <Grid className="AllTodo" container spacing={2} sx={{backgroundColor:"#ffffff",display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"10px",borderRadius:"7px"}} >
        <Grid size={8} className= "AllRite" >
            <Typography variant="h5" component="div" sx={{fontSize:"30px"}}>
                  {todo.title}
            </Typography>
            <Typography variant="p" component="div">
                  {todo.description}
            </Typography>

        </Grid>
        <Grid size={4} sx={{display:"flex",justifyContent:"flex-end",gap:"7px"}}> 
       <IconButton  className='efectebutom' onClick = {handleCmpletedChange} style={{backgroundColor:todo.completed ? "green": "#1b67116c", border: "1px solid #ffffff"  }}>
        <CheckOutlinedIcon  />
      </IconButton>
       <IconButton  onClick={()=>{handleClickOpen(todo)}} className='efectebutom' >
        <ModeEditOutlinedIcon  />
      </IconButton>
       <IconButton  className='efectebutom' onClick={()=>{handleClickDelete(todo)}}>
        <DeleteOutlineOutlinedIcon  />
      </IconButton>
        </Grid>
  


      </Grid>
    </Box>

  );
}
export default Todo;