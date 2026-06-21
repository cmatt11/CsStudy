import { useState } from "react";
import HomePage from "./pages/HomePage";
import Year1Page from "./pages/Year1Page";
import Year2Page from "./pages/Year2Page";
import Year3Page from "./pages/Year3Page";
import Year4Page from "./pages/Year4Page";
import MasterPage from "./pages/MasterPage";

type PageType = "home" | "year1" | "year2" | "year3" | "year4" | "master";

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>("home");

  const navigateTo = (page: PageType) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#ead9c5] text-[#16110f]">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_16%_12%,rgba(249,168,212,0.38),transparent_28%),radial-gradient(circle_at_80%_4%,rgba(255,255,255,0.78),transparent_22%),linear-gradient(135deg,#ead9c5_0%,#f7efe5_50%,#e8c9d2_100%)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-[0.08] [background-image:linear-gradient(#16110f_1px,transparent_1px),linear-gradient(90deg,#16110f_1px,transparent_1px)] [background-size:44px_44px]" />

      {currentPage === "home" && <HomePage onNavigate={navigateTo} />}
      {currentPage === "year1" && <Year1Page onNavigate={navigateTo} />}
      {currentPage === "year2" && <Year2Page onNavigate={navigateTo} />}
      {currentPage === "year3" && <Year3Page onNavigate={navigateTo} />}
      {currentPage === "year4" && <Year4Page onNavigate={navigateTo} />}
      {currentPage === "master" && <MasterPage onNavigate={navigateTo} />}
    </div>
  );
}

export default App;
