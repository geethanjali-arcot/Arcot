import React from "react";
import SolutionsHeader from "./SolutionsHeader";
import Overview from "./Overview";
import StepSection from "./StepSection";
export default function Solutions() {
  return (
    <div className="bg-black min-h-screen">
      <SolutionsHeader />
      <Overview />
      <StepSection />
    </div>
  );
}