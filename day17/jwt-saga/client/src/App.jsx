import { Routes, Route, Link } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./app/store";
import AuthProvider from "./provider/authProvider";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import Login from "./pages/Login";
import PostSearch from "./components/PostSearch";

const App = () => (
  <Provider store={store}>
    <AuthProvider>
      <nav>
        <Link to="/" style={{ fontSize: "20px", textDecoration: "none", marginRight: "10px" }}>Home | </Link>{' '}
        <Link to="/login" style={{ fontSize: "20px", textDecoration: "none" }}>Login</Link>
      </nav>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute />}>
          <Route path="/" element={<PostSearch />} />
        </Route>
      </Routes>
    </AuthProvider>
  </Provider>
);

export default App;
// to login we would need login with "test" and password as "123456"