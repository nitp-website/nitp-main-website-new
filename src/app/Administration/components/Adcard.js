"use client";
import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, User } from "lucide-react";

const Adcard = ({ name, designation, type, department, email, image, url }) => {
  const resolvedHref = url || (email ? `/profile/${String(email).trim()}` : "");
  const isExternal = resolvedHref.startsWith("http");
  const displayName = name?.trim() || designation || "Member";
  const showDesignation = Boolean(name?.trim() && designation);

  const cardBody = (
    <div
      className={`group relative flex flex-col justify-between h-full bg-white rounded-xl border border-gray-200 border-t-4 border-t-[#8B3A32] p-5 shadow-sm transition-all duration-200 ${
        resolvedHref
          ? "hover:shadow-md hover:border-red-300 hover:-translate-y-0.5 cursor-pointer"
          : ""
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="shrink-0">
          {image ? (
            <img
              src={image}
              alt={displayName}
              className="w-14 h-14 rounded-full object-cover object-top border border-gray-200 bg-gray-50"
            />
          ) : (
            <div className="w-14 h-14 rounded-full bg-[#F8F0EE] border border-red-100 flex items-center justify-center text-[#8B3A32]">
              <User className="w-6 h-6" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-base font-bold text-[#5D1A14] leading-snug break-words group-hover:text-red-900">
            {displayName}
          </h3>

          {showDesignation && (
            <p className="text-sm font-medium text-gray-700 mt-1 leading-snug break-words">
              {designation}
            </p>
          )}

          {department && !designation?.toLowerCase().includes(department.toLowerCase()) && (
            <p className="text-xs text-gray-500 mt-1 leading-snug break-words">
              {department}
            </p>
          )}
        </div>
      </div>

      {(type || email || resolvedHref) && (
        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 min-w-0 flex-wrap">
            {type && (
              <span className="inline-flex items-center text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#F8F0EE] text-[#8B3A32] border border-red-100 break-words">
                {type}
              </span>
            )}
            {email && !String(type || "").includes("@") && (
              <span className="inline-flex items-center gap-1 text-xs text-gray-500 truncate max-w-[200px]">
                <Mail className="w-3.5 h-3.5 text-[#8B3A32] shrink-0" />
                <span className="truncate">{email}</span>
              </span>
            )}
          </div>

          {resolvedHref && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#8B3A32] group-hover:text-[#5D1A14] ml-auto shrink-0">
              <span>Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (!resolvedHref) {
    return cardBody;
  }

  if (isExternal) {
    return (
      <a
        href={resolvedHref}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full no-underline"
      >
        {cardBody}
      </a>
    );
  }

  return (
    <Link href={resolvedHref} className="block h-full no-underline">
      {cardBody}
    </Link>
  );
};

export default Adcard;
