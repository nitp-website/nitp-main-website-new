import React from "react";
import axios from "axios";
import { Star } from "lucide-react";
import { FiStar } from "react-icons/fi";

/**
 * Extract start timestamp (in ms) from notice object or date value.
 */
export function getNoticeStartDate(noticeOrDate) {
  if (!noticeOrDate) return null;

  const parseTimestamp = (val) => {
    if (val === null || val === undefined || val === "") return null;
    if (typeof val === "number") return isNaN(val) ? null : val;
    if (typeof val === "string") {
      const trimmed = val.trim();
      if (!trimmed) return null;
      if (/^\d+$/.test(trimmed)) {
        const num = parseInt(trimmed, 10);
        return isNaN(num) ? null : num;
      }
      const parsed = Date.parse(trimmed);
      return isNaN(parsed) ? null : parsed;
    }
    return null;
  };

  if (typeof noticeOrDate === "number" || typeof noticeOrDate === "string") {
    return parseTimestamp(noticeOrDate);
  }

  const n = noticeOrDate;
  return (
    parseTimestamp(n.openDate) ??
    parseTimestamp(n.timestamp) ??
    parseTimestamp(n.event_date) ??
    parseTimestamp(n.eventStartDate) ??
    parseTimestamp(n.published_on) ??
    parseTimestamp(n.date) ??
    parseTimestamp(n.createdAt) ??
    parseTimestamp(n.updatedAt) ??
    null
  );
}

export function getNoticeEndDate(noticeOrDate) {
  if (!noticeOrDate) return null;

  const parseTimestamp = (val) => {
    if (val === null || val === undefined || val === "") return null;
    if (typeof val === "number") return isNaN(val) ? null : val;
    if (typeof val === "string") {
      const trimmed = val.trim();
      if (!trimmed) return null;
      if (/^\d+$/.test(trimmed)) {
        const num = parseInt(trimmed, 10);
        return isNaN(num) ? null : num;
      }
      const parsed = Date.parse(trimmed);
      return isNaN(parsed) ? null : parsed;
    }
    return null;
  };

  if (typeof noticeOrDate === "number" || typeof noticeOrDate === "string") {
    return parseTimestamp(noticeOrDate);
  }

  const n = noticeOrDate;
  return (
    parseTimestamp(n.closeDate) ??
    parseTimestamp(n.endDate) ??
    parseTimestamp(n.end_date) ??
    parseTimestamp(n.eventEndDate) ??
    null
  );
}

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

function toISTDateString(ts) {
  return new Date(ts + IST_OFFSET_MS).toISOString().slice(0, 10);
}

/**
 * Check if a notice's end date has crossed.
 * Closing date is inclusive for the entire day (IST); disappears starting the next day.
 */
export function isNoticeEndCrossed(noticeOrDate) {
  const endTs = getNoticeEndDate(noticeOrDate);
  if (!endTs) return false;
  return toISTDateString(Date.now()) > toISTDateString(endTs);
}

/**
 * Check if a notice is "NEW".
 * Notice displays the NEW tag throughout its duration until its end date has passed.
 * Does not use is_new field.
 */
export function isNoticeNew(noticeOrDate) {
  if (!noticeOrDate) return false;
  return !isNoticeEndCrossed(noticeOrDate);
}

/**
 * Component to render notice title along with additional_title in red brackets if present.
 */
export const NoticeTitle = ({ title, additionalTitle, className = "" }) => {
  return (
    <span className={className}>
      <span>{title}</span>
      {additionalTitle ? (
        <span className="block text-red-600 font-semibold mt-0.5">
          ({additionalTitle})
        </span>
      ) : null}
    </span>
  );
};

/**
 * Component to render blinking NEW badge if notice's end date has not passed.
 * Important/Star icon commented out as per instructions.
 */
export const NoticeBadge = ({
  notice,
  openDate,
  timestamp,
  /* important,
  imp,
  is_new,
  starType = "lucide", */
  className = "",
}) => {
  const noticeObj =
    typeof notice === "object" && notice !== null
      ? notice
      : {
        openDate,
        timestamp,
      };

  const isNew = isNoticeNew(noticeObj);

  /*
  const isImp =
    noticeObj.important === 1 ||
    noticeObj.important === true ||
    imp === 1 ||
    imp === true;
  */

  if (isNew) {
    return (
      <span
        className={`animate-pulse bg-red-600 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded flex-shrink-0 uppercase tracking-wider ${className}`}
      >
        NEW
      </span>
    );
  }

  /*
  if (isImp) {
    if (starType === "fi") {
      return (
        <FiStar
          className={`h-3.5 w-3.5 flex-shrink-0 text-red-500 fill-red-500 ${className}`}
        />
      );
    }
    return (
      <Star
        className={`h-4 w-4 flex-shrink-0 text-yellow-500 fill-yellow-500 ${className}`}
      />
    );
  }
  */

  return null;
};

/**
 * Safely parse notice link (handles objects, JSON strings, and direct URL strings).
 */
export function parseNoticeLink(link) {
  if (!link) return "";
  if (typeof link === "object") {
    return link.url || link.link || "";
  }
  if (typeof link === "string") {
    const trimmed = link.trim();
    if (!trimmed) return "";
    if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
      try {
        const parsed = JSON.parse(trimmed);
        return parsed?.url || parsed?.link || "";
      } catch (e) {
        return "";
      }
    }
    return trimmed;
  }
  return "";
}

/**
 * Safely parse, filter out attachments without valid URLs, and deduplicate by URL.
 */
export function getValidAttachments(attachments) {
  let list = attachments;
  if (typeof list === "string") {
    const trimmed = list.trim();
    if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
      try {
        list = JSON.parse(trimmed);
      } catch (e) {
        list = [];
      }
    } else {
      list = [];
    }
  }

  if (!Array.isArray(list)) {
    if (list && typeof list === "object" && list.url) {
      list = [list];
    } else {
      return [];
    }
  }

  const seenUrls = new Set();
  const validList = [];

  for (const item of list) {
    if (!item) continue;
    const url = typeof item === "string" ? item.trim() : item.url ? String(item.url).trim() : "";
    if (!url) continue;

    const normalizeUrl = (u) => String(u).trim().replace(/\/+$/, "");
    const normalized = normalizeUrl(url);

    if (seenUrls.has(normalized)) continue;
    seenUrls.add(normalized);

    const caption = typeof item === "object" && item.caption ? String(item.caption).trim() : "";
    validList.push({
      ...(typeof item === "object" ? item : {}),
      url,
      caption,
    });
  }

  return validList;
}

// In-flight promise deduplication cache for notice endpoints
const noticeUrlPromises = new Map();

export async function fetchNoticeUrl(url) {
  if (noticeUrlPromises.has(url)) {
    return noticeUrlPromises.get(url);
  }
  const p = axios
    .get(url)
    .then((res) => res)
    .finally(() => {
      // Keep in cache for 30 seconds to prevent burst duplicates across components
      setTimeout(() => {
        noticeUrlPromises.delete(url);
      }, 30000);
    });
  noticeUrlPromises.set(url, p);
  return p;
}

/**
 * Fetch all paginated notice items for a given notice API endpoint.
 */
export async function fetchAllNoticePages(urlBase, limit = 100) {
  const collected = [];
  let page = 1;
  let totalPages = 1;

  do {
    const separator = urlBase.includes("?") ? "&" : "?";
    const response = await axios.get(`${urlBase}${separator}page=${page}&limit=${limit}`);
    const payload = response?.data;
    const items = Array.isArray(payload)
      ? payload
      : Array.isArray(payload?.data)
        ? payload.data
        : [];

    if (items.length > 0) {
      collected.push(...items);
    }

    totalPages = Number(payload?.totalPages) || 1;
    if (items.length < limit) break;
    page += 1;
  } while (page <= totalPages);

  return collected;
}

