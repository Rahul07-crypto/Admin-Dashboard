export default function Badge({ status }) {
  const colors = {
    Active: "bg-green-500",
    Pending: "bg-yellow-500",
    Blocked: "bg-red-500",
  };

  return (
    <span className={`px-3 py-1 text-xs rounded-full ${colors[status]}`}>
      {status}
    </span>
  );
}