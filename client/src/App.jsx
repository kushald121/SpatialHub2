
import Home from "./pages/home";
import Login from "./pages/login";
import Main from "./pages/main";
import Auth from "./pages/Auth";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const App = () => (
      <BrowserRouter>
        <Routes>
<<<<<<< HEAD
          <Route path="/" element={<Index />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
=======
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/main" element = {<Main/>}/>
         <Route path = "/signup" element = {<Auth/>} />

>>>>>>> 8ef5e9f8dbb29930dfa430c6483d0092ccc3ed60
        </Routes>
      </BrowserRouter>
   );

export default App;
