"use client";
import React, { useMemo } from "react";
import AdminPageShell, { AdminSectionGrid } from "../components/AdminPageShell";
import Admin from "../admin";
import { enrichMemberWithDirectory, getProfilePath, useAdminDirectory } from "../adminApi";

const DEAN_EMAIL_MAP = {
  academic: "dean.ac@nitp.ac.in",
  "student welfare": "dean.sw@nitp.ac.in",
  "faculty welfare": "dean.fw@nitp.ac.in",
  "research": "dean.rc@nitp.ac.in",
  "planning": "dean.pd@nitp.ac.in",
  "outreach": "dean.oa@nitp.ac.in",
};

function getDeanOfficeEmail(responsibility = "") {
  const lower = responsibility.toLowerCase();
  for (const [key, addr] of Object.entries(DEAN_EMAIL_MAP)) {
    if (lower.includes(key)) return addr;
  }
  return "";
}

const DeansPage = () => {
  const directory = useAdminDirectory();

  const deansData = useMemo(() => {
    const fallbackDeans = Admin.find((item) => item.data === "deans")?.content || [];
    const apiDeans = (directory.facultyList || []).filter((f) =>
      /^dean\b/i.test((f.academic_responsibility || "").trim())
    );

    if (apiDeans.length === 0) {
      return fallbackDeans.map((d) => enrichMemberWithDirectory(d, directory));
    }

    const orderKeywords = [
      "academic",
      "student welfare",
      "faculty welfare",
      "research",
      "planning",
      "outreach",
    ];

    const getOrder = (resp = "") => {
      const idx = orderKeywords.findIndex((k) => resp.toLowerCase().includes(k));
      return idx === -1 ? orderKeywords.length : idx;
    };

    return apiDeans
      .sort(
        (a, b) =>
          getOrder(a.academic_responsibility) - getOrder(b.academic_responsibility)
      )
      .map((f) => ({
        name: f.name,
        designation: f.academic_responsibility,
        department: f.department,
        email: f.email,
        image: f.image,
        type: getDeanOfficeEmail(f.academic_responsibility) || "Dean",
        url: getProfilePath(f.email),
      }));
  }, [directory]);

  const assDeansData = useMemo(() => {
    const curated = (Admin.find((item) => item.data === "assdeans")?.content || []).map(
      (item) => enrichMemberWithDirectory(item, directory)
    );
    const knownEmails = new Set(
      curated.map((item) => item.email?.toLowerCase()).filter(Boolean)
    );

    const extraFromApi = (directory.facultyList || [])
      .filter(
        (f) =>
          /associate\s*dean/i.test(f.academic_responsibility || "") &&
          !knownEmails.has((f.email || "").toLowerCase())
      )
      .map((f) => ({
        name: f.name,
        designation: f.academic_responsibility,
        department: f.department,
        email: f.email,
        image: f.image,
        type: "Associate Dean",
        url: getProfilePath(f.email),
      }));

    return [...curated, ...extraFromApi];
  }, [directory]);

  return (
    <AdminPageShell
      title="Deans & Associate Deans"
      subtitle="Academic and administrative leadership at NIT Patna"
    >
      <AdminSectionGrid
        title="Deans"
        members={deansData}
        loading={directory.loading && deansData.length === 0}
        skeletonCount={6}
      />
      <AdminSectionGrid
        title="Associate Deans"
        members={assDeansData}
        loading={directory.loading && assDeansData.length === 0}
        skeletonCount={5}
      />
    </AdminPageShell>
  );
};

export default DeansPage;
