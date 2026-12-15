"use client";
import React, { useMemo } from "react";
import AdminPageShell, { AdminSectionGrid } from "../components/AdminPageShell";
import { getProfilePath, useAdminDirectory } from "../adminApi";

const RegistrarPage = () => {
  const { officersList, loading } = useAdminDirectory();

  const registrarData = useMemo(() => {
    const apiRegistrar = (officersList || []).filter(
      (o) =>
        /^registrar$/i.test((o.designation || "").trim()) ||
        (o.email || "").toLowerCase() === "registrar@nitp.ac.in"
    );

    if (apiRegistrar.length > 0) {
      return apiRegistrar.map((o) => ({
        name: o.name,
        designation: o.designation || "Registrar",
        department: "National Institute of Technology Patna",
        email: o.email,
        image: o.image,
        type: o.email || "Registrar",
        url: getProfilePath(o.email),
      }));
    }

    return [
      {
        name: "Dr. Asit Narayan",
        designation: "Registrar",
        department: "National Institute of Technology Patna",
        email: "registrar@nitp.ac.in",
        type: "registrar@nitp.ac.in",
        url: getProfilePath("registrar@nitp.ac.in"),
      },
    ];
  }, [officersList]);

  return (
    <AdminPageShell title="Registrar">
      <AdminSectionGrid
        members={registrarData}
        loading={loading && registrarData.length === 0}
        skeletonCount={1}
        singleCenter
      />
    </AdminPageShell>
  );
};

export default RegistrarPage;
