import { useDispatch } from "react-redux";
import { resetAuthUser } from "../../redux/slices/AuthSlice.ts";

const Logout = () => {

  const dispatch = useDispatch();


  const handleLogout = () => {

    dispatch(resetAuthUser());

  };

  return (
    <div>
      {/* Button that logs the user out */}
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Logout;
