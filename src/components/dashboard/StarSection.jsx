import { useEffect, useState } from "react";
import StarCard from "./StarCard";
import Loader from "../ui/Loader";
import { Users, DollarSign, ShoppingCart, BarChart3 } from "lucide-react";
import { fetchStats } from "../../services/fakeApi";

const icons = [Users, DollarSign, ShoppingCart, BarChart3];

export default function StarSection() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats().then(setStats);
  }, []);

  if (!stats) return <Loader />;

  return (
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <StarCard
          key={i}
          title={stat.title}
          value={stat.value.toString()}
          icon={icons[i]}
        />
      ))}
    </div>
  );
}