"use client";
import React from "react";
import { AdminCommitteePage } from "../components/AdminPageShell";

const IDCPage = () => (
  <AdminCommitteePage
    title="Institute Disciplinary Committee"
    adminKey="idc"
    skeletonCount={9}
  />
);

export default IDCPage;
