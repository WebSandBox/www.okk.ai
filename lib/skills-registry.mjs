const allowedLicenses = new Set(["MIT", "Apache-2.0"]);

export function normalizeSkillQuery(value) {
  return String(value ?? "").normalize("NFKC").trim().toLocaleLowerCase("en-US");
}

export function validateRegistryEntry(entry) {
  if (!entry || typeof entry !== "object") return { valid: false, reason: "Entry must be an object" };
  if (typeof entry.id !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.id)) return { valid: false, reason: "Invalid stable id" };
  if (typeof entry.name !== "string" || !entry.name.trim() || entry.name.length > 100) return { valid: false, reason: "Invalid name" };
  if (typeof entry.repository !== "string" || !/^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(entry.repository)) return { valid: false, reason: "Repository must be a canonical GitHub URL" };
  if (!allowedLicenses.has(entry.license)) return { valid: false, reason: "License is not in the reviewed allow-list" };
  if (!["reference", "planned", "prototype", "integrated"].includes(entry.status)) return { valid: false, reason: "Unknown integration status" };
  return { valid: true, reason: null };
}

export function searchRegistry(entries, query, category = "all") {
  const needle = normalizeSkillQuery(query);
  return entries.filter((entry) => {
    const categoryMatch = category === "all" || entry.category === category;
    const haystack = normalizeSkillQuery([entry.name, entry.description, entry.repository, entry.license, entry.runtime, entry.status].join(" "));
    return categoryMatch && (!needle || haystack.includes(needle));
  });
}
