"use client";
import React, { useMemo } from "react";
import Admincard from "../Admincard";
import Admin from "../admin";
import { enrichMemberWithDirectory, useAdminDirectory } from "../adminApi";

export function AdminGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-xl border border-gray-200 border-t-4 border-t-red-200 p-5 shadow-sm animate-pulse"
        >
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-full bg-gray-200 shrink-0" />
            <div className="flex-1 space-y-2 pt-1">
              <div className="h-4 bg-gray-200 rounded w-3/4" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
              <div className="h-3 bg-gray-100 rounded w-2/3" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between">
            <div className="h-5 bg-gray-100 rounded-full w-20" />
            <div className="h-4 bg-gray-100 rounded w-14" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function AdminSectionGrid({ title, members, singleCenter = false, loading = false, skeletonCount = 6 }) {
  if (!loading && (!members || members.length === 0)) {
    return null;
  }

  const gridClass =
    singleCenter && members?.length === 1
      ? "max-w-md mx-auto"
      : singleCenter && members?.length === 2
        ? "grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto"
        : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto";

  return (
    <section className="mb-10">
      {title && (
        <div className="text-center mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-[#5D1A14]">{title}</h2>
          <div className="h-0.5 w-16 bg-[#8B3A32] mx-auto mt-2 rounded-full" />
        </div>
      )}

      {loading ? (
        <AdminGridSkeleton count={skeletonCount} />
      ) : (
        <div className={gridClass}>
          {members.map((item, idx) => (
            <Admincard
              key={item.email || `${item.name}-${idx}`}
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
      )}
    </section>
  );
}

export default function AdminPageShell({ title, subtitle, children }) {
  return (
    <div className="min-h-[60vh] bg-gray-50/40 px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-2xl md:text-3xl font-bold text-red-900 tracking-tight">
            {title}
          </h1>
          <div className="h-1 w-20 bg-red-800 mx-auto mt-2.5 rounded-full" />
          {subtitle && (
            <p className="text-sm text-gray-600 mt-3 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </div>
    </div>
  );
}

export function AdminCommitteePage({ title, subtitle, adminKey, skeletonCount = 6, singleCenter = false }) {
  const directory = useAdminDirectory();
  const baseMembers = useMemo(
    () => Admin.find((item) => item.data === adminKey)?.content || [],
    [adminKey]
  );

  const members = useMemo(
    () => baseMembers.map((member) => enrichMemberWithDirectory(member, directory)),
    [baseMembers, directory]
  );

  return (
    <AdminPageShell title={title} subtitle={subtitle}>
      <AdminSectionGrid
        members={members}
        loading={directory.loading && baseMembers.length === 0}
        skeletonCount={skeletonCount}
        singleCenter={singleCenter}
      />
    </AdminPageShell>
  );
}
