export function fetchStats() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { title: "Total Users", value: 12540 },
        { title: "Revenue", value: 45200 },
        { title: "Orders", value: 1240 },
        { title: "Growth", value: 12 },
      ]);
    }, 1200);
  });
}