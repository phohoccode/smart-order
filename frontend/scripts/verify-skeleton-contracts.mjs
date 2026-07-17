import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const sourceRoot = join(root, "src");
const appRoot = join(sourceRoot, "app");

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = join(directory, entry.name);
    return entry.isDirectory() ? walk(fullPath) : [fullPath];
  });
}

function source(path) {
  return readFileSync(join(root, path), "utf8");
}

const sourceFiles = walk(sourceRoot).filter((file) => file.endsWith(".tsx"));
const loadingFiles = walk(appRoot).filter((file) => file.endsWith("loading.tsx"));
const skeletonPrimitive = source("src/components/ui/skeleton.tsx");
const loadingComponents = source("src/components/shared/loading-skeletons.tsx");

assert.ok(
  loadingFiles.length >= 50,
  `Expected route-level loading coverage, found only ${loadingFiles.length} files.`,
);

for (const requiredFile of [
  "src/app/(customer)/loading.tsx",
  "src/app/admin/loading.tsx",
  "src/app/staff/loading.tsx",
  "src/app/admin/categories/loading.tsx",
  "src/app/admin/categories/new/loading.tsx",
  "src/app/admin/categories/[id]/edit/loading.tsx",
  "src/app/(customer)/products/loading.tsx",
  "src/app/(customer)/products/[slug]/loading.tsx",
  "src/app/staff/pos/loading.tsx",
]) {
  assert.ok(source(requiredFile).length > 0, `Missing required loading file: ${requiredFile}`);
}

assert.match(skeletonPrimitive, /motion-reduce:animate-none/);
assert.match(skeletonPrimitive, /aria-hidden="true"/);
assert.match(loadingComponents, /aria-busy="true"/);
assert.match(loadingComponents, /aria-live="polite"/);
assert.match(loadingComponents, /role="status"/);
assert.match(loadingComponents, /sm:grid-cols-2/);
assert.match(loadingComponents, /lg:grid-cols-3/);
assert.match(loadingComponents, /xl:grid-cols-4/);

const rawPulseFiles = sourceFiles.filter((file) => {
  if (file.endsWith(join("components", "ui", "skeleton.tsx"))) return false;
  return readFileSync(file, "utf8").includes("animate-pulse");
});
assert.deepEqual(
  rawPulseFiles.map((file) => relative(root, file)),
  [],
  "All pulse animation must go through the shared Skeleton primitive.",
);

const interactivePattern = /<(?:button|input|select|textarea|a)\b|<Link\b|tabIndex=/;
const interactiveLoadingFiles = loadingFiles.filter((file) =>
  interactivePattern.test(readFileSync(file, "utf8")),
);
assert.deepEqual(
  interactiveLoadingFiles.map((file) => relative(root, file)),
  [],
  "Route loading fallbacks must not expose focusable fake controls.",
);

const productClient = source("src/features/shop/products-client.tsx");
assert.match(productClient, /aria-busy=\{isFiltering\}/);
assert.match(productClient, /isFiltering && "opacity-60"/);
assert.match(productClient, /products\.items\.length \? \(/);
assert.ok(
  productClient.indexOf("products.items.length ? (") <
    productClient.indexOf("<ProductGridSkeleton />"),
  "Existing product data must be preferred over the initial empty skeleton.",
);

console.log(
  `Skeleton contracts passed: ${loadingFiles.length} route fallbacks, ${sourceFiles.length} TSX files scanned.`,
);
