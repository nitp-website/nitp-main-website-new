"use client";
import React, { useMemo } from "react";
import Admincard from "../AdminCard";
import { enrichMemberWithDirectory, useAdminDirectory } from "../../adminApi";
import "../style.css";

const CHIEF_PROCTOR_MEMBERS = [
  {
    name: "Prof. Prabhat Kumar",
    designation: "Professor, CSE Dept.",
    type: "Chief Proctor",
    email: "prabhat@nitp.ac.in",
  },
];

const Page = () => {
  const directory = useAdminDirectory();

  const members = useMemo(
    () =>
      CHIEF_PROCTOR_MEMBERS.map((member) =>
        enrichMemberWithDirectory(member, directory)
      ),
    [directory]
  );

  return (
    <div className="flex flex-col px-4 md:px-16 mt-10 w-full mb-10">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-red-900">Chief Proctor</h1>
        <div className="h-1 w-16 bg-red-800 mx-auto mt-2 rounded-full" />
      </div>
      <div className="max-w-md w-full mx-auto">
        {members.map((item, idx) => (
          <Admincard
            key={item.email || idx}
            name={item.name}
            designation={item.designation}
            department={item.department}
            type={item.type}
            email={item.email}
            image={item.image}
            url={item.url}
          />
        ))}
      </div>
    </div>
  );
};

export default Page;
