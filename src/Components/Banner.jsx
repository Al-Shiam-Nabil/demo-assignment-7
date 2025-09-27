import React from "react";
import vector1 from "../assets/vector1.png";

const Banner = ({ updatedData, resolvedTask }) => {
  const filterProgress = updatedData.filter(
    (data) => data.status === "In-Progress"
  );

  return (
    <div className="flex flex-col md:flex-row justify-center items-center gap-8 py-[72px] overflow-hidden">
      <div className="w-full h-[220px] bg-linear-45 from-[#632EE3] to-[#9F62F2] rounded-lg relative flex justify-center items-center gap-2 flex-col text-white  ">
        <img className="absolute -left-[40px]" src={vector1} alt="" />

        <p className="text-2xl">In-Progress</p>
        <h3 className="text-6xl font-semibold">{filterProgress.length}</h3>

        <img
          className="absolute -right-[40px] rotate-y-180 h"
          src={vector1}
          alt=""
        />
      </div>

      <div className="w-full h-[220px] bg-linear-45 from-[#54CF68] to-[#00827A] flex justify-center items-center flex-col gap-2 text-white relative rounded-lg">
        <img className="absolute -left-[40px]" src={vector1} alt="" />
        <p className="text-2xl">Resolved</p>
        <h3 className="text-6xl font-semibold">{resolvedTask.length}</h3>
        <img
          className="absolute -right-[40px] rotate-y-180"
          src={vector1}
          alt=""
        />
      </div>
    </div>
  );
};

export default Banner;
