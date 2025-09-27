import React, { use, useState } from "react";
import Banner from "./Banner";
import Tickets from "./Tickets";
import Container from "./Container";

const MainSection = ({dataFetch }) => {
  const issuesData = use(dataFetch);

  const [updatedIssues, setUpdatedIssues] = useState(issuesData);
  const [resolved, setResolved] = useState([]);

  return (
    <div className="bg-[#f5f5f5] pb-[70px]">
      <Container>
        <Banner updatedData={updatedIssues} resolvedTask={resolved}></Banner>
        <Tickets
          updatedIssues={updatedIssues}
          setUpdatedIssues={setUpdatedIssues}
          resolved={resolved}
          SetResolved={setResolved}
        ></Tickets>
      </Container>
    </div>
  );
};

export default MainSection;
