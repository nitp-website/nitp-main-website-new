"use client";
import React, { useMemo } from "react";
import Admincard from "../../AdminCard";
import Sidebar from "../../components/Sidebar";
import { enrichMemberWithDirectory, useAdminDirectory } from "../../../adminApi";
import "../../style.css";

const DEPUTY_PROCTORS = [
  {
    name: "Prof. Sunita Kumari",
    designation: "Professor, Civil Engineering Dept.",
    type: "Dy. Chief Proctor",
    email: "sunitafce@nitp.ac.in",
  },
  {
    name: "Dr. Ajay Kumar",
    designation: "Associate Professor, Arch. & Plann. Dept.",
    type: "Dy. Chief Proctor",
    email: "arajay@nitp.ac.in",
  },
];

const Page = () => {
  const directory = useAdminDirectory();

  const members = useMemo(
    () =>
      DEPUTY_PROCTORS.map((member) =>
        enrichMemberWithDirectory(member, directory)
      ),
    [directory]
  );

  return (
    <div className="flex flex-col md:flex-row px-4 md:px-16 mt-10 w-full mb-10 gap-8">
      <div className="mt-2 md:mt-0 shrink-0">
        <Sidebar />
      </div>
      <div className="flex flex-col flex-1">
        <div className="mb-6 text-center md:text-left">
          <h1 className="text-2xl font-bold text-red-900">
            Deputy Chief Proctors
          </h1>
          <div className="h-1 w-16 bg-red-800 mt-2 rounded-full mx-auto md:mx-0" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl">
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
    </div>
  );
};

export default Page;
