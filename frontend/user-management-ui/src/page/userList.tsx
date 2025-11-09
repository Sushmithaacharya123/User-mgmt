import { useEffect, useState } from "react";
import { api } from "../services/api";
import UserCard from "../components/userCard";
import type { User } from "../types/user";

const UserList = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await api.get<User[]>("/users");
      setUsers(res.data);
    };
    fetchUsers();
  }, []);

  return (
    <div>
      <h2>All Users</h2>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        users.map((user) => <UserCard key={user._id} user={user} />)
      )}
    </div>
  );
};

export default UserList;
