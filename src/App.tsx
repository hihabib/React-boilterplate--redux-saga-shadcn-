import { useEffect } from "react";
import { Button } from "./components/ui/button";
import { useDispatch } from "react-redux";
import { fetchLogin } from "./store/features/auth/authSlice";

const App = () => {
  const dispatch = useDispatch();
  useEffect(() => {
      dispatch(fetchLogin({
        email: "habibulislam6862@gmail.com",
        password: "123456",
      }))
  }, [dispatch]);
  return (
    <div>
      <h1>Hello World</h1>

      <Button>Click me</Button>
    </div>
  );
};

export default App;