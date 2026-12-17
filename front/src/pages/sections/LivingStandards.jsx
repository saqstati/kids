import React from "react";
import slideImg from "../../assets/images/slide-5.png";
import SectionDataPage from "../../components/SectionDataPage";
import { defaultFilterData } from "../../components/sectionFilterData";

const livingStandardsFilterData = defaultFilterData.map((filter) =>
  filter.key === "multi" ? { ...filter, categories: [1] } : filter,
);

const LivingStandards = ({ language }) => {
  return (
    <SectionDataPage
      language={language}
      sectionKey="living-standards"
      slideImg={slideImg}
      titleEN="Living Standards"
      titleGE="ცხოვრების დონე"
      coverPdfNumber={5}
      filterData={livingStandardsFilterData}
    />
  );
};

export default LivingStandards;
