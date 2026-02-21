import logo from './logo.svg';
import './App.css';
import {BrowserRouter,Routes, Route} from 'react-router-dom'
import Login from './Components/Admin/Adminlogin';
import Userregistration from './Components/User/Userregistration';
import Forgetpassword from './Components/User/UserForgetpassword';
import Userlogin from './Components/User/Userlogin';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import Userhomepage from './Components/User/Userhomepage';
import Usernavbar from './Components/User/Usernavbar';
import Userfooter from './Components/User/Userfooter';
import Adminpanel from './Components/Admin/Adminpanel';
import Admindashboard from './Components/Admin/Admindashboard';
import Adminmanageusers from './Components/Admin/Adminmanageusers';
import Adminmanageposts from './Components/Admin/Adminmanageposts';
import Userviewallblog from './Components/User/Userviewallblog';
import Usersingleblog from './Components/User/Usersingleblog';
import AdminEditPost from './Components/Admin/Admineditposts';
import Useraddposts from './Components/User/Useraddposts';
import AdminHome from './Components/Admin/Adminhome';
import Adminpendingposts from './Components/Admin/Adminpendingposts';
import Userprofile from './Components/User/Userprofile';
import Adminviewallblog from './Components/Admin/Adminviewallblog';
import Adminsingleblog from './Components/Admin/Adminsingleblog';
import Usermypost from './Components/User/Usermypost';
import Usereditposts from './Components/User/Usereditposts';

function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <Routes>
        <Route path='/Admin-login' element={<Login/>} />
        <Route path='/User-Registration' element={<Userregistration/>}/>
        <Route path='/User-forgetpassword' element={<Forgetpassword/>}/>
        <Route path='/user-login' element={<Userlogin/>}/>
        <Route path='/user-homepage' element={<Userhomepage/>}/>
        <Route path='/User-navbar' element={<Usernavbar/>}/>
        <Route path='/User-footer' element={<Userfooter/>}/>
        <Route path='/admin-dashboard' element={<Adminpanel type='dashboard'/>}/>
        <Route path='/admin-manageusers' element={<Adminpanel type='manage-users'/>}/>
        <Route path='/admin-manageposts' element={<Adminpanel type='manage-post' />}/>
        <Route path='/Admin-singlepost' element={<Adminpanel type='Admin-singlepost' />}/>
        <Route path='/Admin-editposts' element={<Adminpanel type='Admin-edit' />}/>
        <Route path='/Admin-pendingposts' element={<Adminpanel type='Admin-pendingposts'/>}/>
        <Route path='/Admin-allposts' element={<Adminviewallblog/>}/>
        <Route path='/Admin-singlepost' element={<Adminsingleblog/>}/>
        <Route path='/Admin-editposts' element={<AdminEditPost/>}/>
        <Route path='/User-addposts' element={<Useraddposts/>}/>
        <Route path='/Admin-home' element={<AdminHome/>}/>
        <Route path='/Admin-pendingposts' element={<Adminpendingposts/>}/>
        <Route path="/Admin-dashboard" element={<AdminHome />} />
        <Route path='/User-profile' element={<Userprofile/>}/>
        <Route path='/User-allposts' element={<Userviewallblog/>}/>
        <Route path='/User-singlepost' element={<Usersingleblog/>}/>
        <Route path='/User-mypost' element={<Usermypost/>}/>
        <Route path='/User-editposts' element={<Usereditposts/>}/>
        </Routes>
      
    </div>
    </BrowserRouter>
  );
}

export default App;
