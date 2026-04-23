import AddUser from "./components/AddUser";
import UserData from "./components/UserData";

function App() {
  return (
    <div className="bg-linear-to-br from-gray-50 to-gray-100 m p-6 md:p-6">
      <div className="max-w-7xl mx-auto ">
        <AddUser />
        <UserData />
      </div>
    </div>
  );
}

export default App;
