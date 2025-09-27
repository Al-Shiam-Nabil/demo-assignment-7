import React from "react";

const ResolveTask = ({resolved }) => {
  return (
    <div className="space-y-3">
      {resolved.length === 0 ? (
        <p className="text-[#627382] lg:text-xs xl:text-base">
          No resolved tasks yet.
        </p>
      ) : (
        resolved.map((item, index) => (
          <div key={index} className="bg-[#EEEEEE] p-3 rounded-sm">
            <h3 className="text-sm sm:text-xs xl:text-sm 2xl:text-base font-medium text-[#001931]">
              {item.title}
            </h3>
          </div>
        ))
      )}
    </div>
  );
};

export default ResolveTask;
