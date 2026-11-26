import { ast, defineRule, registerDiagnostic } from "@biomejs/runtime/plugin";

const HEX_COLOR_RE =
  /#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/;
const FUNC_COLOR_RE = /\b(?:rgba?|hsla?)\s*\([^)]*\)/i;

function readAccessor(obj, key) {
  if (!obj || typeof obj !== "object") return undefined;
  if (key === "constructor" || key === "kind" || /^with[A-Z]/.test(key)) {
    return undefined;
  }

  const desc =
    Object.getOwnPropertyDescriptor(obj, key) ??
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(obj) ?? {}, key);

  if (desc && typeof desc.get === "function") {
    return desc.get.call(obj);
  }

  const val = obj[key];
  if (typeof val === "function") {
    if (val.length > 0) return undefined;
    return val.call(obj);
  }
  return val;
}

function getKind(node) {
  if (!node || typeof node !== "object") return undefined;
  const desc =
    Object.getOwnPropertyDescriptor(node, "kind") ??
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(node) ?? {}, "kind");
  if (desc && typeof desc.get === "function") {
    return desc.get.call(node);
  }
  return typeof node.kind === "function" ? node.kind.call(node) : node.kind;
}

function walkNodes(root, visit) {
  if (!root || typeof root !== "object") return;
  const stack = [root];
  const visited = new Set();

  while (stack.length > 0) {
    const current = stack.pop();
    if (!current || typeof current !== "object" || visited.has(current)) {
      continue;
    }
    visited.add(current);

    if (visit(current) === "stop") return;

    const proto = Object.getPrototypeOf(current);
    const keys = new Set([
      ...Object.getOwnPropertyNames(current),
      ...(proto ? Object.getOwnPropertyNames(proto) : []),
    ]);

    for (const key of keys) {
      const val = readAccessor(current, key);
      if (!val || typeof val !== "object") continue;

      if (Array.isArray(val)) {
        for (const item of val) {
          if (item && typeof item === "object") stack.push(item);
        }
      } else if (typeof val[Symbol.iterator] === "function") {
        for (const item of val) {
          if (item && typeof item === "object") stack.push(item);
        }
      } else {
        stack.push(val);
      }
    }
  }
}

function extractTextFromNode(node) {
  const chunks = [];
  walkNodes(node, (current) => {
    for (const key of ["innerText", "text", "value"]) {
      const v = readAccessor(current, key);
      if (typeof v === "string") {
        chunks.push(v);
      }
    }
  });
  return chunks.join(" ");
}

function hasHardcodedColor(text) {
  if (!text) return false;
  return HEX_COLOR_RE.test(text) || FUNC_COLOR_RE.test(text);
}

function isSxAttribute(attrNode) {
  const nameNode = readAccessor(attrNode, "name");
  if (!nameNode) return false;

  let matched = false;
  walkNodes(nameNode, (n) => {
    for (const key of ["valueToken", "value", "text"]) {
      const raw = readAccessor(n, key);
      const str =
        typeof raw === "string"
          ? raw
          : raw && typeof raw === "object"
            ? (readAccessor(raw, "text") ?? readAccessor(raw, "value") ?? "")
            : "";
      if (String(str).trim() === "sx") {
        matched = true;
        return "stop";
      }
    }
    return undefined;
  });
  return matched;
}

function isStyledCall(callNode) {
  const callee = readAccessor(callNode, "callee");
  if (!callee) return false;

  let matched = false;
  walkNodes(callee, (n) => {
    const kind = getKind(n);
    if (kind === "JS_REFERENCE_IDENTIFIER" || kind === "JS_IDENTIFIER_EXPRESSION") {
      const ident = readAccessor(n, "ident") ?? readAccessor(n, "nameToken") ?? n;
      for (const key of ["valueToken", "value", "text"]) {
        const raw = readAccessor(ident, key);
        const str =
          typeof raw === "string"
            ? raw
            : raw && typeof raw === "object"
              ? (readAccessor(raw, "text") ?? readAccessor(raw, "value") ?? "")
              : "";
        if (String(str).trim() === "styled") {
          matched = true;
          return "stop";
        }
      }
    }
    return undefined;
  });
  return matched;
}

function reportHardcodedColorsInside(rootNode, contextLabel) {
  walkNodes(rootNode, (current) => {
    const kind = getKind(current);
    if (
      kind === "JS_STRING_LITERAL_EXPRESSION" ||
      kind === "JS_TEMPLATE_ELEMENT"
    ) {
      const text = extractTextFromNode(current);
      if (hasHardcodedColor(text)) {
        registerDiagnostic(
          current,
          "warning",
          `${contextLabel} 内で色の直書きが検出されました。theme.palette やテーマ／定数トークンの利用を検討してください。`
        );
      }
    }
  });
}

export const noHardcodedColorInSx = defineRule({
  query: ast("JSX_ATTRIBUTE"),
  run(node) {
    if (!isSxAttribute(node)) return;
    const initializer = readAccessor(node, "initializer") ?? node;
    reportHardcodedColorsInside(initializer, "sx");
  },
});

export const noHardcodedColorInStyled = defineRule({
  query: ast("JS_CALL_EXPRESSION"),
  run(node) {
    if (!isStyledCall(node)) return;
    reportHardcodedColorsInside(node, "styled");
  },
});