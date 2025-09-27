import React from "react";

import Card from "./Card";
import TaskStatus from "./TaskStatus";
import ResolveTask from "./ResolveTask";

const CustomerTickets = ({
  updatedIssues,
  setUpdatedIssues,
 resolved,
 SetResolved,
}) => {
  return (
    <div className="grid lg:grid-cols-12 gap-12 lg:gap-4">
      <div className="col-span-full lg:col-span-9">
        <h2 className="text-xl font-semibold text-[#34485A] mb-4 text-center lg:text-left">
          Customer Tickets
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {updatedIssues.length === 0 ? (
            <h3 className="text-[#627382]">No tickets available now.</h3>
          ) : (
            updatedIssues.map((data) => (
              <Card
                key={data.id}
                data={data}
                updatedIssues={updatedIssues}
                setUpdatedIssues={setUpdatedIssues}
              ></Card>
            ))
          )}
        </div>
      </div>

      <div className="col-span-full lg:col-span-3 flex flex-col  gap-8 sm:gap-5 text-center lg:text-left">
        <div className="flex-1 lg:flex-none">
          <h2 className="text-xl font-semibold text-[#34485A] mb-4">
            Task Status
          </h2>
          <TaskStatus
            updatedIssues={updatedIssues}
            setUpdatedIssues={setUpdatedIssues}
            resolved={resolved}
            SetResolved={SetResolved}
          ></TaskStatus>
        </div>

        <div className="flex-1 lg:flex-none">
          <h2 className="text-xl font-semibold text-[#34485A] mb-4">
            Resolved Task
          </h2>
          <ResolveTask resolved={resolved}></ResolveTask>
        </div>
      </div>
    </div>
  );
};

export default CustomerTickets;
