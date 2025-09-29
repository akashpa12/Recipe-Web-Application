
import Home from './Components/Home/Home';
import Login from './Components/Login/Login';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Register from './Components/Register/Register';
import AddRecipe from './Components/AddRecipe/AddRecipe';
import ViewRecipe from './Components/View/ViewRecipe';
import EditRecipe from './Components/Edit/EditRecipe';
import DeleteRecipe from './Components/Delete/DeleteRecipe';
import About from './Components/About/About';
import Blog from './Components/Blog/Blog';
import AddBlog from './Components/AddBlog/AddBlog';
import Feedback from './Components/FeedBack/Feedback';

function App() {
  return (
    <div >
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={ <Login/>}/> 
        <Route path='/register' element={ <Register/>}/>
        <Route path='/addRecipe' element={ <AddRecipe/>}/>
        <Route path='/viewRecipe' element={ <ViewRecipe/>}/>
        <Route path='/editRecipe/:id' element={ <EditRecipe/>}/>
        <Route path='/deleteRecipe/' element={ <DeleteRecipe/>}/>
        <Route path='/about' element={ <About/>}/>
        <Route path='/blog' element={ <Blog/>}/>
        <Route path='/addblog' element={ <AddBlog/>}/>
        <Route path='/feedback' element={<Feedback/>}/>
      </Routes>
      </BrowserRouter>
      
   
    </div>
  );
}

export default App;
