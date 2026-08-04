import type { ExternalOption } from "rolldown";
import type { ResolvedEnvironment } from "unenv";

/**
 * Adds unenv's externals to whatever the user (or another plugin) already
 * configured instead of replacing it -- `external` can be an array, a
 * string/RegExp, or a function.
 */
const mergeExternal = (
  envExternal: ResolvedEnvironment["external"],
  external: ExternalOption,
): ExternalOption => {
  if (envExternal.length === 0) {
    return external;
  }
  const envExternalSet = new Set(envExternal);
  if (external == null) {
    return [...envExternal];
  }
  if (typeof external === "function") {
    return (id, importer, isResolved) => {
      return external(id, importer, isResolved) || envExternalSet.has(id);
    };
  }

  return [...(Array.isArray(external) ? external : [external]), ...envExternal];
};

export { mergeExternal };
