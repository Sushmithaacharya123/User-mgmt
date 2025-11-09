import type { User } from "../types/user";

const UserCard = ({ user }: { user: User }) => {
  return (
    <div style={{ border: "1px solid #ccc", marginBottom: "10px", padding: "10px" }}>
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <p>Age: {user.age}</p>
      <p>Role: {user.role}</p>
      <p>Joined: {new Date(user.joined_on || "").toLocaleDateString()}</p>
    </div>
  );
};

export default UserCard;
