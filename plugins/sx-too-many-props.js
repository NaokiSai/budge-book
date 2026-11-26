import { ast, defineRule, registerDiagnostic } from '@biomejs/runtime/plugin';

const MAX_SX_PROPS = 4; // 5つ以上（> 4）で warning

function readAccessor(obj, key) {
  if (!obj || typeof obj !== 'object') return undefined;
  if (key === 'constructor' || key === 'kind' || /^with[A-Z]/.test(key)) {
    return undefined;
  }

  const desc =
    Object.getOwnPropertyDescriptor(obj, key) ??
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(obj) ?? {}, key);

  if (desc && typeof desc.get === 'function') {
    return desc.get.call(obj);
  }

  const val = obj[key];
  if (typeof val === 'function') {
    if (val.length > 0) return undefined;
    return val.call(obj);
  }
  return val;
}

function getKind(node) {
  if (!node || typeof node !== 'object') return undefined;
  const desc =
    Object.getOwnPropertyDescriptor(node, 'kind') ??
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(node) ?? {}, 'kind');
  if (desc && typeof desc.get === 'function') {
    return desc.get.call(node);
  }
  return typeof node.kind === 'function' ? node.kind.call(node) : node.kind;
}

function extractText(node) {
  if (!node) return '';
  if (typeof node === 'string') return node;
  if (typeof node !== 'object') return '';

  for (const key of ['text', 'value', 'valueToken']) {
    const v = readAccessor(node, key);
    if (typeof v === 'string') return v;
    if (v && typeof v === 'object') {
      const inner = readAccessor(v, 'text') ?? readAccessor(v, 'value');
      if (typeof inner === 'string') return inner;
    }
  }
  return '';
}

function walkNodes(root, visit) {
  if (!root || typeof root !== 'object') return;
  const stack = [root];
  const visited = new Set();

  while (stack.length > 0) {
    const current = stack.pop();
    if (!current || typeof current !== 'object' || visited.has(current)) {
      continue;
    }
    visited.add(current);

    if (visit(current) === 'stop') return;

    const proto = Object.getPrototypeOf(current);
    const keys = new Set([
      ...Object.getOwnPropertyNames(current),
      ...(proto ? Object.getOwnPropertyNames(proto) : []),
    ]);

    for (const key of keys) {
      const val = readAccessor(current, key);
      if (!val || typeof val !== 'object') continue;

      if (Array.isArray(val)) {
        for (const item of val) {
          if (item && typeof item === 'object') stack.push(item);
        }
      } else if (typeof val[Symbol.iterator] === 'function') {
        for (const item of val) {
          if (item && typeof item === 'object') stack.push(item);
        }
      } else {
        stack.push(val);
      }
    }
  }
}

function isSxAttribute(attrNode) {
  const nameNode = readAccessor(attrNode, 'name');
  if (!nameNode) return false;

  let matched = false;
  walkNodes(nameNode, (n) => {
    const t = extractText(n).trim();
    if (t === 'sx') {
      matched = true;
      return 'stop';
    }
    return undefined;
  });
  return matched;
}

function findObjectExpression(attrNode) {
  const initializer = readAccessor(attrNode, 'initializer') ?? attrNode;
  let found = null;

  walkNodes(initializer, (n) => {
    if (getKind(n) === 'JS_OBJECT_EXPRESSION') {
      found = n;
      return 'stop';
    }
    return undefined;
  });

  return found;
}

function getMembersList(objNode) {
  const members = readAccessor(objNode, 'members');
  if (!members) return [];
  if (Array.isArray(members)) return members;
  if (typeof members[Symbol.iterator] === 'function') return Array.from(members);

  for (const key of ['elements', 'items', 'children', 'nodes', 'list']) {
    const val = readAccessor(members, key);
    if (Array.isArray(val)) return val;
    if (val && typeof val[Symbol.iterator] === 'function') return Array.from(val);
  }
  return [];
}

function findNestedObjectExpressions(memberNode) {
  const valueNode = readAccessor(memberNode, 'value') ?? memberNode;
  const nestedObjects = [];

  walkNodes(valueNode, (n) => {
    if (n !== memberNode && getKind(n) === 'JS_OBJECT_EXPRESSION') {
      nestedObjects.push(n);
    }
  });

  return nestedObjects;
}

function countObjectMembers(objNode, visitedObjects = new Set()) {
  if (!objNode || typeof objNode !== 'object' || visitedObjects.has(objNode)) {
    return 0;
  }
  visitedObjects.add(objNode);

  const items = getMembersList(objNode);
  let count = 0;

  for (const item of items) {
    if (!item || typeof item !== 'object') continue;
    const kind = getKind(item);
    if (
      kind === 'JS_PROPERTY_OBJECT_MEMBER' ||
      kind === 'JS_SHORTHAND_PROPERTY_OBJECT_MEMBER'
    ) {
      count += 1;

      for (const nestedObj of findNestedObjectExpressions(item)) {
        count += countObjectMembers(nestedObj, visitedObjects);
      }
    }
  }

  return count;
}

export const sxTooManyProps = defineRule({
  query: ast('JSX_ATTRIBUTE'),
  run(node) {
    if (!isSxAttribute(node)) return;

    const objNode = findObjectExpression(node);
    if (!objNode) return;

    const propCount = countObjectMembers(objNode);
    if (propCount > MAX_SX_PROPS) {
      registerDiagnostic(
        objNode,
        'warning',
        `sx のプロパティが ${propCount} 個あります（目安 ${MAX_SX_PROPS} 個以内）。styled() やスタイル定義の切り出しを検討してください。`
      );
    }
  },
});