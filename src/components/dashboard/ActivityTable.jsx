import Badge from "../ui/Badge";
import Card from "../ui/Card";

const users = [
  { name: "Rahul", email: "rahul@email.com", status: "Active", role: "Admin" },
  { name: "Aman", email: "aman@email.com", status: "Pending", role: "User" },
  { name: "Priya", email: "priya@email.com", status: "Blocked", role: "Editor" },
];

export default function ActivityTable() {
  return (
    <Card>
      <h3 className="text-lg font-semibold mb-4">User Activity</h3>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="text-gray-400 border-b border-gray-700">
            <tr>
              <th className="py-2">User</th>
              <th>Email</th>
              <th>Status</th>
              <th>Role</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr
                key={index}
                className="border-b border-gray-800 hover:bg-gray-700 transition"
              >
                <td className="py-3">{user.name}</td>
                <td>{user.email}</td>
                <td><Badge status={user.status} /></td>
                <td>{user.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}