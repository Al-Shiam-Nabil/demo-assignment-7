import React from "react";
import { CiCalendarDate } from "react-icons/ci";
import { toast } from "react-toastify";

const Card = ({ updatedIssues, setUpdatedIssues, data }) => {
  const handleCardEvent = (id) => {
    const findIssue = updatedIssues.find((item) => item.id === id);
    const remainingIssues = updatedIssues.filter((item) => item.id !== id);

    if (findIssue.status === "Open") {
      findIssue.status = "In-Progress";
      toast.success('Added to the Task Status Section.');
      setUpdatedIssues([findIssue, ...remainingIssues]);
    }
  };

  return (
    <>
      <div
        onClick={() => handleCardEvent(data.id)}
        className="space-y-2.5 bg-white shadow-sm p-4 sm:p-3 md:p-4 rounded-sm w-full cursor-pointer border-1 border-transparent hover:border-green-300"
      >
        <div className="flex justify-between items-start gap-2">
          <h3 className="text-[#001931] font-medium text-sm xl:text-base">
            {data.title}
          </h3>
          <p
            className={`${
              data.status === "Open"
                ? "bg-green-100 text-green-600"
                : "bg-yellow-100 text-yellow-600"
            }  px-3 py-1 rounded-3xl text-xs lg:text-sm text-nowrap flex items-center`}
          >
            <span
              className={`w-2 h-2 lg:w-2.5 lg:h-2.5 ${
                data.status === "Open" ? "bg-green-500" : "bg-yellow-400"
              } rounded-full inline-block mr-1.5`}
            ></span>
            {data.status}
          </p>
        </div>
        <p className="text-[#627382] text-sm">{data.description}</p>

        <div className="flex justify-between items-center text-[11px] md:text-xs xl:text-sm gap-1 sm:gap-0 flex-wrap">
          <div className="">
            <span className="text-[#627382] mr-4 sm:mr-2 xl:mr-4">
              {data.id}
            </span>
            <span
              className={`${
                data.priority === "HIGH"
                  ? "text-red-500"
                  : data.priority === "MEDIUM"
                  ? "text-yellow-500"
                  : "text-green-500"
              }`}
            >
              {data.priority}
            </span>
          </div>
          <div className="flex sm:justify-center sm:items-center gap-4 sm:gap-2 xl:gap-4">
            <span className="text-[#627382]">{data.customer}</span>
            <span className="flex justify-center items-center gap-1 text-[#627382]">
              <CiCalendarDate className="text-lg" />
              {data.createdAt}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;
