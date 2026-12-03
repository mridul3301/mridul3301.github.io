export interface BibtexField {
  name: string;
  value: string;
}

export interface BibtexEntry {
  type: string;
  key: string;
  fields: BibtexField[];
}

const REMOVED_FIELDS = new Set([
  "abstract",
  "abstractnote",
  "keywords",
  "file",
  "annote",
  "annotation",
  "mendeley-groups",
  "owner",
  "timestamp",
]);

const URL_LIKE_FIELDS = new Set([
  "url",
  "doi",
  "eprint",
  "archiveprefix",
  "eprinttype",
  "primaryclass",
]);

const FIELD_ORDER = [
  "author",
  "title",
  "booktitle",
  "journal",
  "year",
  "month",
  "volume",
  "number",
  "pages",
  "publisher",
  "address",
  "editor",
  "series",
  "edition",
  "chapter",
  "howpublished",
  "organization",
  "school",
  "institution",
  "type",
  "doi",
  "url",
  "isbn",
  "issn",
  "eprint",
  "archiveprefix",
  "eprinttype",
  "primaryclass",
];

function decodeEntities(value: string) {
  return value
    .replace(/&amp;quot;/gi, '"')
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;/g, "'")
    .replace(/&apos;/gi, "'")
    .replace(/&nbsp;/gi, " ")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&amp;/gi, "&");
}

function escapeLatexSpecial(value: string) {
  let result = "";
  for (let i = 0; i < value.length; i++) {
    const char = value[i];
    if ((char === "&" || char === "%" || char === "#" || char === "_") && value[i - 1] !== "\\") {
      result += `\\${char}`;
    } else {
      result += char;
    }
  }
  return result;
}

function normalizeValue(name: string, value: string) {
  const lowerName = name.toLowerCase();
  let normalized = decodeEntities(value)
    .replace(/<[^>]*>/g, "")
    .replace(/\s*\n\s*/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!normalized) return "";

  if (lowerName === "pages") {
    normalized = normalized.replace(/[–—]/g, "--").replace(/(\d)\s*-\s*(\d)/g, "$1--$2");
  }

  if (!URL_LIKE_FIELDS.has(lowerName)) {
    normalized = escapeLatexSpecial(normalized);
  }

  return normalized;
}

function parseFields(source: string, start: number) {
  const fields: BibtexField[] = [];
  let index = start;
  const length = source.length;

  while (index < length) {
    while (index < length && (/\s/.test(source[index]) || source[index] === ",")) {
      index += 1;
    }

    if (index >= length) break;
    if (source[index] === "}") {
      index += 1;
      break;
    }

    const nameStart = index;
    while (
      index < length &&
      source[index] !== "=" &&
      source[index] !== "}" &&
      source[index] !== ","
    ) {
      index += 1;
    }

    const name = source.slice(nameStart, index).trim();
    if (!name || source[index] !== "=") {
      if (source[index] === "}") {
        index += 1;
        break;
      }
      index += 1;
      continue;
    }

    index += 1;
    while (index < length && /\s/.test(source[index])) index += 1;

    let value = "";

    if (source[index] === "{") {
      let depth = 0;
      const valueStart = index + 1;
      for (; index < length; index += 1) {
        const char = source[index];
        if (char === "\\") {
          index += 1;
          continue;
        }
        if (char === "{") {
          depth += 1;
        } else if (char === "}") {
          depth -= 1;
          if (depth === 0) {
            value = source.slice(valueStart, index);
            index += 1;
            break;
          }
        }
      }
    } else if (source[index] === '"' || source[index] === "'") {
      const quote = source[index];
      const valueStart = index + 1;
      index += 1;
      for (; index < length; index += 1) {
        const char = source[index];
        if (char === "\\") {
          index += 1;
          continue;
        }
        if (char === quote) {
          value = source.slice(valueStart, index);
          index += 1;
          break;
        }
      }
    } else {
      const valueStart = index;
      while (index < length && source[index] !== "," && source[index] !== "}") {
        index += 1;
      }
      value = source.slice(valueStart, index);
    }

    fields.push({ name, value });
  }

  return fields;
}

export function parseBibtex(raw: string): BibtexEntry | null {
  const source = raw.trim();
  const match = /^@\s*([a-zA-Z]+)\s*\{\s*([^,\s]+)\s*,/.exec(source);
  if (!match) return null;

  return {
    type: match[1].toLowerCase(),
    key: match[2].trim(),
    fields: parseFields(source, match[0].length),
  };
}

function normalizeEntry(entry: BibtexEntry): BibtexEntry {
  const seen = new Set<string>();
  const fields: BibtexField[] = [];

  for (const field of entry.fields) {
    const name = field.name.toLowerCase();
    if (seen.has(name) || REMOVED_FIELDS.has(name)) continue;

    const value = normalizeValue(name, field.value);
    if (!value) continue;

    seen.add(name);
    fields.push({ name, value });
  }

  fields.sort((a, b) => {
    const aIndex = FIELD_ORDER.indexOf(a.name);
    const bIndex = FIELD_ORDER.indexOf(b.name);
    if (aIndex === -1 && bIndex === -1) return 0;
    if (aIndex === -1) return 1;
    if (bIndex === -1) return -1;
    return aIndex - bIndex;
  });

  return { ...entry, fields };
}

export function formatBibtex(entry: BibtexEntry): string {
  const normalized = normalizeEntry(entry);
  const lines = [`@${normalized.type}{${normalized.key},`];

  normalized.fields.forEach((field, index) => {
    const comma = index < normalized.fields.length - 1 ? "," : "";
    lines.push(`  ${field.name} = {${field.value}}${comma}`);
  });

  lines.push("}");
  return lines.join("\n");
}

/**
 * Converts stored BibTeX into clean, copy-ready BibTeX for LaTeX/Overleaf.
 * It normalises delimiters, removes fragile metadata fields (such as
 * abstracts and file paths), decodes HTML entities, escapes LaTeX special
 * characters, and fixes malformed trailing braces.
 */
export function cleanBibtex(raw: string): string {
  const entry = parseBibtex(raw);
  if (!entry) return raw.trim();
  return formatBibtex(entry);
}
