// import Dashboard from "./page/dashboard";
import UserList from "./page/userList";

const App = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>User Management System</h1>
      <UserList />
      {/* <Dashboard /> */}
      <button onClick={() => window.location.href = "/dashboard"}>Dashboard</button>
    </div>
  );
};

export default App;
