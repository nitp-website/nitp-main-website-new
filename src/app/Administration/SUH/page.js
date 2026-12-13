"use client";
import React from "react";
import { AdminCommitteePage } from "../components/AdminPageShell";

const ServiceUnitPage = () => (
  <AdminCommitteePage
    title="Service Unit Heads"
    adminKey="serviceunit"
    skeletonCount={12}
  />
);

export default ServiceUnitPage;
