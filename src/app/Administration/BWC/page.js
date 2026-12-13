"use client";
import React from "react";
import { AdminCommitteePage } from "../components/AdminPageShell";

const BWCPage = () => (
  <AdminCommitteePage
    title="Building and Works Committee"
    adminKey="bwc"
    skeletonCount={7}
  />
);

export default BWCPage;
