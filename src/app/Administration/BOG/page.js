"use client";
import React from "react";
import { AdminCommitteePage } from "../components/AdminPageShell";

const BOGPage = () => (
  <AdminCommitteePage
    title="Board of Governors"
    adminKey="bog"
    skeletonCount={8}
  />
);

export default BOGPage;
