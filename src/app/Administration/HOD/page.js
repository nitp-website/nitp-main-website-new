"use client";
import React, { useMemo } from "react";
import AdminPageShell, { AdminSectionGrid } from "../components/AdminPageShell";
import { getProfilePath, useAdminDirectory } from "../adminApi";

const HODPage = () => {
  const { facultyList, loading } = useAdminDirectory();

  const hodMembers = useMemo(() => {
    return (facultyList || [])
      .filter(
        (f) =>
          /\bhod\b/i.test(f.designation || "") ||
          /\bhod\b/i.test(f.academic_responsibility || "")
      )
      .sort((a, b) => (a.department || "").localeCompare(b.department || ""))
      .map((f) => ({
        name: f.name,
        designation: f.designation,
        department: f.department,
        email: f.email,
        image: f.image,
        type: "Head of Department",
        url: getProfilePath(f.email),
      }));
  }, [facultyList]);

  return (
    <AdminPageShell
      title="Head of Departments"
      subtitle="Departmental leadership across National Institute of Technology Patna"
    >
      <AdminSectionGrid
        members={hodMembers}
        loading={loading}
        skeletonCount={9}
      />
      {!loading && hodMembers.length === 0 && (
        <p className="text-center text-sm text-gray-500 py-8">
          No Head of Department records found.
        </p>
      )}
    </AdminPageShell>
  );
};

export default HODPage;
