import Card from "../ui/Card";
import CountUp from "react-countup";

export default function StarCard({ title, value, icon: Icon }) {
  const number = parseFloat(value.replace(/[^0-9.]/g, ""));

  return (
    <Card>
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-400 text-sm">{title}</p>

          <h3 className="text-2xl font-bold">
            <CountUp end={number} duration={2} separator="," />
          </h3>
        </div>

        <Icon size={26} />
      </div>
    </Card>
  );
}