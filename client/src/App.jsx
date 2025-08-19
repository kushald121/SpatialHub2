
import Home from "./pages/home";
import Login from "./pages/login";
import Main from "./pages/main";
import Auth from "./pages/Auth";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const App = () => (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/main" element = {<Main/>}/>
         <Route path = "/signup" element = {<Auth/>} />

        </Routes>
      </BrowserRouter>
   );

export default App;
