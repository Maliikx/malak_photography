import { Suspense } from "react";
import PortfolioList from "./PortfolioList";

export const metadata = {
  title: "Portfolio",
  description: "Weddings, portraits, fashion and commercial work by Malak Photography.",
};

export default function PortfolioPage() {
  return (
    <div className="page">
      <Suspense>
        <PortfolioList />
      </Suspense>
    </div>
  );
}
