"use client";
import React from "react";
import { AdminCommitteePage } from "../components/AdminPageShell";

const FCPage = () => (
  <AdminCommitteePage
    title="Finance Committee"
    adminKey="fc"
    skeletonCount={5}
  />
);

export default FCPage;
