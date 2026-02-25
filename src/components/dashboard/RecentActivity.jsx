import Card from "../ui/Card";

const activities = [
  "Rahul added a new user",
  "Order #231 completed",
  "Payment received from client",
  "System updated successfully",
];

export default function RecentActivity() {
  return (
    <Card>
      <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
      <ul className="space-y-3 text-gray-400">
        {activities.map((item, index) => (
          <li key={index} className="border-b border-gray-700 pb-2">
            {item}
          </li>
        ))}
      </ul>
    </Card>
  );
}