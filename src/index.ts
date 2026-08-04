import type { Plugin } from "rolldown";
import { defineEnv, type CreateEnvOptions } from "unenv";
import { mergeExternal } from "./utils/mergeExternal.ts";

const id = "virtual:unenv/polyfills";
const resolvedId = "\0" + id;

export type { CreateEnvOptions };

export default function (opts: CreateEnvOptions = {}): Plugin {
  const { env } = defineEnv({
    /**
     * `resolve` by default is false, leading to bare specifiers such as
     * `unenv/node/buffer`. Since this plugin depends on `unenv` transitively,
     * that specifier may not be able to resolve under some package managers
     * like pnpm that don't allow access to transitive deps. Hence, default to
     * `true`
     *
     * @see {@link https://github.com/nitrojs/nitro/blob/52abde8aa9d85215bc0e8dc3b007f29fc6112ac3/src/build/config.ts#L41}
     */
    resolve: true,
    ...opts,
  });

  return {
    name: "unenv",
    options: (options) => {
      return {
        ...options,
        external: mergeExternal(env.external, options.external ?? []),
        resolve: {
          ...options.resolve,
          alias: {
            ...env.alias,
            ...options.resolve?.alias,
          },
        },
        transform: {
          ...options.transform,
          /**
           * Use `rolldown`'s native inject. Since this option is only avaliable
           * on rolldown and not in rollup (which requires
           * `@rollup/plugin-inject`), this plugin is incompatible with vite <8,
           * which uses rollup for builds. Per
           * `@rolldown/plugin-node-polyfills`, this is much more efficient.
           *
           * @see {@link https://github.com/rolldown/rolldown-plugin-node-polyfills/blob/b4df7dfc447fd6b77c7e3f95645f1524d9aee947/README.md?plain=1#L5}
           */
          inject: {
            // unenv's tuple values are always exactly [module, exportName]:
            // its type just isn't narrowed as closesly as Rolldown's.
            ...(env.inject as Readonly<
              Record<string, string | [string, string]>
            >),
            ...options.transform?.inject,
          },
        },
      };
    },
    resolveId(source) {
      if (source === id) {
        // Polyfills by definition have side effects
        return { id: resolvedId, moduleSideEffects: true };
      }
      return null;
    },
    load(id) {
      if (id === resolvedId) {
        return env.polyfill
          .map((file) => `import ${JSON.stringify(file)};`)
          .join("\n");
      }
      return null;
    },
  };
}
