import { useEffect, useState } from "react";

export type Role = "creator" | "brand";

const KEY = "cc.role";

export function getRole(): Role {
  if (typeof window === "undefined") return "creator";
  const v = window.localStorage.getItem(KEY);
  return v === "brand" ? "brand" : "creator";
}

export function setRole(role: Role) {
  window.localStorage.setItem(KEY, role);
  window.dispatchEvent(new CustomEvent("cc-role-change", { detail: role }));
}

export function useRole(): [Role, (r: Role) => void] {
  const [role, setRoleState] = useState<Role>(() => getRole());

  useEffect(() => {
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<Role>).detail;
      if (detail === "brand" || detail === "creator") setRoleState(detail);
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) setRoleState(getRole());
    };
    window.addEventListener("cc-role-change", onChange);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("cc-role-change", onChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const update = (r: Role) => {
    setRole(r);
    setRoleState(r);
  };
  return [role, update];
}
