import React from "react";
import { toast } from "react-toastify";

const TaskStatus = ({
   updatedIssues,
  setUpdatedIssues,
 resolved,
  SetResolved,
}) => {
  const filterProgressIssues = updatedIssues.filter(
    (item) => item.status === "In-Progress"
  );


  const handlaCompeteBtn = (id) => {
    const findTask = updatedIssues.find((item) => item.id === id);
    const remainingTask = updatedIssues.filter((item) => item.id !== id);

    if (findTask.status === "In-Progress") {
      findTask.status = "Resolved";
    }

    setUpdatedIssues([...remainingTask]);
    SetResolved([findTask, ...resolved]);
    toast.success('issue resovled.');
  };

  return (
    <div className="space-y-3">
      {filterProgressIssues.length === 0 ? (
        <p className="text-[#627382] lg:text-xs xl:text-base">
          Select a ticket to add to Task Status.
        </p>
      ) : (
        filterProgressIssues.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-sm rounded-sm p-3 space-y-3"
          >
            <h3 className="text-sm sm:text-xs md:text-sm lg:text-xs xl:text-base font-medium text-[#001931]">
    
              {item.title}
            </h3>
            <button
              onClick={() => handlaCompeteBtn(item.id)}
              className="btn text-sm lg:text-base w-full bg-[#02A53B] text-white font-semibold hover:bg-green-700"
            >
              Complete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default TaskStatus;
