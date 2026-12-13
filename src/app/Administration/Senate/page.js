"use client";
import React, { useMemo } from "react";
import AdminPageShell, { AdminSectionGrid } from "../components/AdminPageShell";
import { SENATE_SECTIONS } from "../admin";
import { enrichMemberWithDirectory, getProfilePath, useAdminDirectory } from "../adminApi";

const SenatePage = () => {
  const directory = useAdminDirectory();

  const chairman = useMemo(
    () => SENATE_SECTIONS.chairman.map((m) => enrichMemberWithDirectory(m, directory)),
    [directory]
  );

  const professors = useMemo(
    () => SENATE_SECTIONS.professors.map((m) => enrichMemberWithDirectory(m, directory)),
    [directory]
  );

  const specialInvitees = useMemo(() => {
    return (directory.facultyList || [])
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
        type: "Special Invitee (HoD)",
        url: getProfilePath(f.email),
      }));
  }, [directory.facultyList]);

  const educationists = useMemo(
    () => SENATE_SECTIONS.educationists.map((m) => enrichMemberWithDirectory(m, directory)),
    [directory]
  );

  const secretary = useMemo(
    () => SENATE_SECTIONS.secretary.map((m) => enrichMemberWithDirectory(m, directory)),
    [directory]
  );

  return (
    <AdminPageShell
      title="Senate"
      subtitle="Constituted as per the 52nd Senate Meeting Notice (Ref. NITP/RO/64/2026)"
    >
      <AdminSectionGrid
        title="Chairman"
        members={chairman}
        singleCenter
      />
      <AdminSectionGrid
        title="Members — The Professors"
        members={professors}
      />
      <AdminSectionGrid
        title="Special Invitees — All Head of the Departments"
        members={specialInvitees}
        loading={directory.loading && specialInvitees.length === 0}
        skeletonCount={6}
      />
      <AdminSectionGrid
        title="Members — Educationists of Repute"
        members={educationists}
      />
      <AdminSectionGrid
        title="Secretary to Senate"
        members={secretary}
        singleCenter
      />
    </AdminPageShell>
  );
};

export default SenatePage;
