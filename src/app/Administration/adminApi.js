"use client";
import { useEffect, useState } from "react";
import { extractApiArray, getBackendApiUrl } from "@/lib/apiHelpers";

let cachedDirectory = null;
let directoryPromise = null;

function isActivePerson(person) {
  if (!person) return false;
  const retired =
    String(person.is_retired) === "1" ||
    person.is_retired === 1 ||
    person.is_retired === true;
  const memoriam =
    String(person.in_memoriam) === "1" ||
    person.in_memoriam === 1 ||
    person.in_memoriam === true;
  return !retired && !memoriam;
}

/**
 * Fetch active faculty and officer records once and cache in memory across Administration pages.
 */
export async function fetchAdminDirectory() {
  if (cachedDirectory) return cachedDirectory;

  if (!directoryPromise) {
    directoryPromise = (async () => {
      const facultyUrl = getBackendApiUrl("/api/v2/faculty?type=all");
      const officersUrl = getBackendApiUrl("/api/staff?type=officers");

      const [facultyRes, officersRes] = await Promise.allSettled([
        fetch(facultyUrl).then((r) => (r.ok ? r.json() : [])),
        fetch(officersUrl).then((r) => (r.ok ? r.json() : [])),
      ]);

      const facultyList =
        facultyRes.status === "fulfilled" ? extractApiArray(facultyRes.value) : [];
      const officersList =
        officersRes.status === "fulfilled" ? extractApiArray(officersRes.value) : [];

      const byEmail = new Map();
      const people = [];

      for (const person of [...facultyList, ...officersList]) {
        if (!isActivePerson(person)) continue;
        const email = person.email ? String(person.email).trim().toLowerCase() : "";
        if (email && !byEmail.has(email)) {
          byEmail.set(email, person);
          people.push(person);
        } else if (!email) {
          people.push(person);
        }
      }

      const result = { people, facultyList: facultyList.filter(isActivePerson), officersList: officersList.filter(isActivePerson), byEmail };
      if (people.length > 0) {
        cachedDirectory = result;
      }
      return result;
    })().finally(() => {
      directoryPromise = null;
    });
  }

  return directoryPromise;
}

export function getProfilePath(email) {
  if (!email) return "";
  return `/profile/${String(email).trim()}`;
}

/**
 * Merge a static/curated member entry with live API data using email.
 */
export function enrichMemberWithDirectory(member, directory) {
  if (!member) return member;
  const lookupEmail = member.email ? String(member.email).trim().toLowerCase() : "";
  const apiPerson = lookupEmail ? directory?.byEmail?.get(lookupEmail) : null;

  const resolvedEmail = apiPerson?.email || member.email || "";
  const profileUrl = resolvedEmail ? getProfilePath(resolvedEmail) : member.url || "";

  return {
    ...member,
    name: apiPerson?.name?.trim() || member.name,
    image: apiPerson?.image || member.image || "",
    department: member.department || apiPerson?.department || "",
    designation: member.designation || apiPerson?.designation || "",
    email: resolvedEmail,
    url: profileUrl,
  };
}

/**
 * React hook returning the cached faculty + officers directory for Administration pages.
 */
export function useAdminDirectory() {
  const [directory, setDirectory] = useState(
    cachedDirectory || { people: [], facultyList: [], officersList: [], byEmail: new Map() }
  );
  const [loading, setLoading] = useState(!cachedDirectory);

  useEffect(() => {
    let mounted = true;
    fetchAdminDirectory()
      .then((res) => {
        if (mounted) {
          setDirectory(res);
          setLoading(false);
        }
      })
      .catch(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return { ...directory, loading };
}
