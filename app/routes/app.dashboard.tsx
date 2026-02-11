import { useOutletContext } from "react-router";
import Dashboard from "~/components/Dashboard";

interface AppContext {
  points: number;
  badges: string[];
  addPoints: (pts: number) => void;
}

export default function DashboardRoute() {
  const { points, badges } = useOutletContext<AppContext>();
  return <Dashboard points={points} badges={badges} />;
}
