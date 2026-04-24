import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import "./App.css";
import Todo from "./Todo";
import { TodoContext } from './TodoContext';
import { useContext,useState,useEffect,useMemo } from 'react';
import TextField from '@mui/material/TextField';
import uniqid from 'uniqid';
import Button from '@mui/material/Button';
import ErrorIcon from '@mui/icons-material/Error';
import {useSnackBar} from "./SnackBarContext";

import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import * as React from 'react';



const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

function TodoList() {

  let {Alltodos,setAllTodos} = useContext(TodoContext);
  let {handleOpenSnack} = useSnackBar();
  let [inputFiledAdd ,setInputFiledAdd] = useState("");
  let [todo,setTodo] = useState("");
  let [currentButtom,setCurrentButtom] = useState("all")

  const [open, setOpen] = useState(false);
const [Close, setClose] = useState(false);

function handleEdite(){
  let newTodo = Alltodos.map((t)=>{
    if(t.id===todo.id){
      return {...t,title:todo.title,description:todo.description}
    }else{
      return t
    }
  })

  setAllTodos([...newTodo]);
  handleOpenSnack("تم تعديل المهمه بنجاح")
      localStorage.setItem("itemsAll",JSON.stringify(newTodo))
}

  const handleClickOpen = (todo) => {
    setTodo(todo)
    setOpen(true);
  };
  const handleClickDelete =(todo)=>{
    setTodo(todo)
      setClose(true);
  }

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setClose(false);
  };

 
 useEffect(()=>{
   let LoclaData = JSON.parse(localStorage.getItem("itemsAll")) || [];
   setAllTodos(LoclaData)
  },[setAllTodos])
  function HandleAddTodo(){
    let newTodo = {
      id:uniqid(),
      title:inputFiledAdd,
      description:"اضف تفاصيل مهمتك الجديده هنا",
      completed:false
    }
    let newAll = [...Alltodos,newTodo]
    setAllTodos(newAll)
    localStorage.setItem("itemsAll",JSON.stringify(newAll));
    handleOpenSnack("تم اضافه  مهمه جديده ")
   setInputFiledAdd("")
  }

  
  function deleteTodo(){
    let newTodo = Alltodos.filter((t)=>{
      return t.id !== todo.id
    })
    setAllTodos([...newTodo]);
    handleOpenSnack("تم حذف المهمه بنجاح")
    localStorage.setItem("itemsAll",JSON.stringify(newTodo))
  }



  let newAllTodos = Alltodos;

  let comleted = useMemo(()=>{
    return Alltodos.filter(e=>{
    return e.completed
  })
  },[Alltodos])

  let notComleted = useMemo(()=>{
    return Alltodos.filter(e=>{
    return !e.completed
  })
  },[Alltodos])

  

  if(currentButtom ==="complted"){
          newAllTodos = comleted;

  }else if(currentButtom ==="notCompletd"){
          newAllTodos = notComleted
  }
  else{
        newAllTodos = Alltodos
  }


     let LoclaData = JSON.parse(localStorage.getItem("itemsAll")) || [];

       let Data = newAllTodos.map((todo) => {
    return <Todo key={todo.id} todo = {todo} handleClickOpen ={handleClickOpen} handleClickDelete ={handleClickDelete} />
  });

  return (
     
      <Container maxWidth="sm">
          <Card sx={{ minWidth: 275 ,marginTop:"15px",marginBottom:"15px"}}>
      <CardContent>
       < div style= {{textAlign: 'center'}}>
   
        <Typography  style={{fontFamily:"nedal-fonts",fontWeight:"800",marginBottom:"10px"}} variant="h4" component="div">
          يومياتي
        </Typography>
        <Typography variant="div" style={{fontWeight:"500"}}>
رتّب يومك وأنجز مهامك بسهولة.              
          
        </Typography>
            </div>

                  <Divider  style={{marginTop:"5px"}}/>

      </CardContent>


        <ToggleButtonGroup style={{display:"flex",justifyContent:"center",gap:"7px",fontWeight:"900",marginBottom:"10px"}}
      color="primary"
      value={currentButtom}
      exclusive
      onChange={(e)=>{setCurrentButtom(e.target.value)}}
      aria-label="Platform"
    >
      <ToggleButton value="all">الكل</ToggleButton>
      <ToggleButton value="complted">المنجز</ToggleButton>
      <ToggleButton value="notCompletd">غير المنجز</ToggleButton>
    </ToggleButtonGroup>

    <div className = "AreaTodo" style = {{backgroundColor:"#0c054f",padding:"7px",maxHeight:"290px",overflowY:"auto"}}>

    {LoclaData.length === 0 ? <Typography variant="h5" component="div" sx={{fontSize:"30px",textAlign:"center" , marginTop:"20px",display:"flex",justifyContent:"center",alignItems:"center",backgroundColor:"#491e1e",padding:"20px",borderRadius:"7px",color:"#ffffff"}}>
       <ErrorIcon sx={{fontSize:"40px",marginLeft:"20px"}}/>   لا توجد مهام حالياً ابدأ بإضافة مهمة جديدة

        </Typography> :Data}

      {/* {Data} */}
    </div>
    <div className = {"inputpross"}>
      
      <TextField id="description-input" label="اضف مهامك من هنا" variant="outlined" value ={inputFiledAdd} onChange = {(e)=>{setInputFiledAdd(e.target.value)}} />
      <Button variant="contained" onClick = {HandleAddTodo} disabled = {inputFiledAdd.trim() ==="" ?true:false} >
        اضافه
      </Button>
    </div>



      

   
      <Dialog
        open={open}
        slots={{
          transition: Transition,
        }}
        keepMounted
        onClose={handleClose}
        aria-describedby="alert-dialog-slide-description"
        role="alertdialog"
      >
        <DialogTitle variant ="h4" >{  "تعديل   هذه المهمه من هنا   "}</DialogTitle>
        <DialogContent style={{display:"flex",flexDirection:"column",gap:"40px"}}>
        
                <TextField id="title-input" label="تعديل العنوان" variant="standard" value={todo.title||""} onChange={(e) => setTodo({...todo,title:e.target.value})} />
                <TextField id="standard-basic" label="تعديل الوصف" variant="standard" value={todo.description||""} onChange={(e) => setTodo({...todo,description:e.target.value})} />
                
                    </DialogContent>
        <DialogActions>
          <Button onClick={()=>{
            handleEdite()
            handleClose();
          }} autoFocus>
            موفق
          </Button>
          <Button onClick={handleClose}>الغاء</Button>
        </DialogActions>
      </Dialog>
  

   
      <Dialog
        open={Close}
        slots={{
          transition: Transition,
        }}
        keepMounted
        onClose={handleOpen}
        aria-describedby="alert-dialog-slide-description"
        role="alertdialog"
      >
        <DialogTitle variant ="h4" >{  "هل تريد  حذف هذه المهمه ؟      "}</DialogTitle>
        <DialogContent style={{display:"flex",flexDirection:"column",gap:"40px"}}>
عند حذف هذه المهمة، لا يمكن استرجاعها نهائيًا.                    </DialogContent>
        <DialogActions>
          <Button onClick={()=>{
            deleteTodo()
            handleOpen();
          }} autoFocus>
            حذف 
          </Button>
          <Button onClick={handleOpen}>الغاء</Button>
        </DialogActions>
      </Dialog>

        
   




    </Card>
      </Container>
  ); 
}

export default TodoList;