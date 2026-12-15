"use client";
import React, { useMemo } from "react";
import Sidebar from "../components/Sidebar";
import Admincard from "../../Admincard";
import { enrichMemberWithDirectory, useAdminDirectory } from "../../adminApi";

const CVO_MEMBERS = [
  {
    name: "Dr. Amit Kumar Singh",
    designation: "Associate Professor",
    department: "Department of Computer Science & Engineering",
    type: "Chief Vigilance Officer",
    email: "amit.singh@nitp.ac.in",
  },
];

const CVOPage = () => {
  const directory = useAdminDirectory();

  const committeeMembers = useMemo(
    () =>
      CVO_MEMBERS.map((member) => enrichMemberWithDirectory(member, directory)),
    [directory]
  );

  return (
    <div className="flex flex-col md:flex-row px-4 md:px-16 mt-10 w-full mb-10 gap-8">
      <div className="mt-2 md:mt-0 shrink-0">
        <Sidebar />
      </div>

      <div className="flex flex-col flex-1">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-red-900">
            Chief Vigilance Officer
          </h1>
          <div className="h-1 w-16 bg-red-800 mt-2 rounded-full" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {committeeMembers.map((member, i) => (
            <Admincard
              key={member.email || i}
              name={member.name}
              designation={member.designation}
              department={member.department}
              type={member.type}
              email={member.email}
              image={member.image}
              url={member.url}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CVOPage;
