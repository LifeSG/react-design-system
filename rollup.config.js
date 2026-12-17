import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

import commonjs from "@rollup/plugin-commonjs";
import image from "@rollup/plugin-image";
import json from "@rollup/plugin-json";
import { nodeResolve } from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import wyw from "@wyw-in-js/rollup";
import postcss from "postcss";
import postcssImports from "postcss-import";
import postcssMixins from "postcss-mixins";
import copy from "rollup-plugin-copy";
import excludeDependenciesFromBundle from "rollup-plugin-exclude-dependencies-from-bundle";
import generatePackageJson from "rollup-plugin-generate-package-json";
import { libStylePlugin } from "rollup-plugin-lib-style";
import typescript from "rollup-plugin-typescript2";
import { require as tsRequire } from "tsx/cjs/api";

const dirsToIgnore = new Set(["custom-types", "shared", "util", "__mocks__"]);

const srcDir = "src";
const subDirs = fs
    .readdirSync(srcDir, { withFileTypes: true })
    .filter(
        (dirent) =>
            dirent.isDirectory() &&
            fs.existsSync(path.join(srcDir, dirent.name, "index.ts")) &&
            !dirsToIgnore.has(dirent.name)
    )
    .map((dirent) => dirent.name);

const subEntries = subDirs.reduce((acc, name) => {
    acc[`${name}/index`] = path.join(srcDir, name, "index.ts");
    return acc;
}, {});

const input = {
    index: "src/index.ts",
    ...subEntries,
};

const subExports = subDirs.reduce((acc, name) => {
    acc[`./${name}`] = {
        types: `./${name}/index.d.ts`,
        import: `./${name}/index.js`,
        require: `./cjs/${name}/index.js`,
        // Reference: https://nodejs.org/api/packages.html#conditional-exports
        default: `./${name}/index.js`, // For any unknown JS environment, fallback to ESM build
    };
    return acc;
}, {});

const basePlugins = [
    excludeDependenciesFromBundle(), // Exclude dependencies and peer dependencies from the bundle
    nodeResolve({ browser: true }), // Locates modules in the project's node_modules directory
    commonjs(), // converts CommonJS to ES6 modules
    json(), // converts JSON files to ES6 modules
];

// Wraps the external function set by excludeDependenciesFromBundle to
// force-bundle external CSS imports (processed by libStylePlugin) while
// keeping JS external.
function bundleExternalCss() {
    const externalImports = [
        "@govtechsg/sgds-web-component/themes/", // SGDS theme
        "react-zoom-pan-pinch/dist/",
    ];

    return {
        name: "bundle-external-css",
        options(opts) {
            const originalExternal = opts.external;
            if (typeof originalExternal === "function") {
                return {
                    ...opts,
                    external(id, parentId, isResolved) {
                        if (
                            externalImports.some((prefix) =>
                                id.startsWith(prefix)
                            )
                        ) {
                            return false;
                        }
                        return originalExternal(id, parentId, isResolved);
                    },
                };
            }
            return opts;
        },
    };
}

// Compute and inject the static CSP hash of the inline script
function inlineScriptHash() {
    const PLACEHOLDER = "__FDS_INLINE_SCRIPT_CSP_HASH__";
    const { BREAKPOINT_INLINE_SCRIPT } = tsRequire(
        "./src/theme/theme-provider/breakpoint.ts",
        import.meta.url
    );
    const digest = createHash("sha256")
        .update(BREAKPOINT_INLINE_SCRIPT)
        .digest("base64");
    const hash = `'sha256-${digest}'`;

    return {
        name: "hash-inline-script",
        transform(code) {
            if (!code.includes(PLACEHOLDER)) return null;
            return {
                code: code.replaceAll(PLACEHOLDER, hash),
            };
        },
    };
}

const plugins = [
    ...basePlugins,
    bundleExternalCss(),
    inlineScriptHash(),
    typescript({
        useTsconfigDeclarationDir: true,
        tsconfig: "tsconfig.build.json",
    }),
    terser(), // Helps remove comments, whitespace or logging codes
    generatePackageJson({
        outputFolder: "dist",
        additionalDependencies: ["@govtechsg/sgds-web-component"],
        baseContents: (pkg) => ({
            name: pkg.name,
            version: pkg.version,
            description: pkg.description,
            keywords: pkg.keywords,
            homepage: pkg.homepage,
            bugs: pkg.bugs,
            license: pkg.license,
            repository: pkg.repository,
            engines: pkg.engines,
            main: "./cjs/index.js",
            module: "./index.js",
            types: "./index.d.ts",
            bin: pkg.bin,
            exports: {
                ".": {
                    types: "./index.d.ts",
                    import: "./index.js",
                    require: "./cjs/index.js",
                    // Reference: https://nodejs.org/api/packages.html#conditional-exports
                    default: "./index.js", // For any unknown JS environment, fallback to ESM build
                },
                "./theme/styles/*.css": {
                    default: "./theme/styles/*.css",
                },
                ...subExports,
            },
            dependencies: pkg.dependencies,
            peerDependencies: pkg.peerDependencies,
        }),
    }),
    // Writes dist/cjs/package.json so Node.js treats those files as CommonJS.
    generatePackageJson({
        outputFolder: "dist/cjs",
        baseContents: { type: "commonjs" },
    }),

    // =========================================================================
    // COMPONENT-SPECIFIC PLUGINS
    // =========================================================================
    image(),
    wyw({
        sourcemap: true,
    }),
    // Handles local component CSS modules (excludes node_modules).
    // Injects an import statement in the source style file and outputs CSS in the same location.
    libStylePlugin({
        exclude: ["**/node_modules/**"],
        customCSSPath: (id) => {
            const relative = path.relative(process.cwd(), id);
            const outputPath = relative.replace("src/", "");
            return "/" + outputPath;
        },
        scopedName: "[local]",
        postCssPlugins: [
            // Inject `@layer fds` into the generated CSS files
            {
                postcssPlugin: "postcss-layer",
                Once(root, { postcss }) {
                    const layer = postcss.atRule({
                        name: "layer",
                        params: "fds",
                        nodes: root.nodes,
                    });
                    root.removeAll();
                    root.append(layer);
                },
            },
        ],
    }),
    // Handles external SGDS web component CSS from node_modules.
    // Ensures SGDS styles are bundled and output to a fixed path for masthead usage.
    libStylePlugin({
        include: ["node_modules/@govtechsg/sgds-web-component/themes/day.css"],
        postCssPlugins: [postcssImports()],
        customCSSInjectedPath: () => {
            return "/sgds-day.css";
        },
        customCSSPath: () => {
            return "/masthead/sgds-day.css";
        },
    }),
    libStylePlugin({
        include: [
            "node_modules/@govtechsg/sgds-web-component/themes/night.css",
        ],
        postCssPlugins: [postcssImports()],
        customCSSInjectedPath: () => {
            return "/sgds-night.css";
        },
        customCSSPath: () => {
            return "/masthead/sgds-night.css";
        },
    }),
    // Handles external react-zoom-pan-pinch CSS from node_modules as runtime
    // style injection is explicitly disabled.
    libStylePlugin({
        include: ["node_modules/react-zoom-pan-pinch/dist/*.css"],
        postCssPlugins: [
            // Inject `@layer fds.react-zoom-pan-pinch` into the generated CSS file
            // This has lower priority than the default `fds` layer.
            {
                postcssPlugin: "postcss-layer",
                Once(root, com) {
                    const { postcss } = com;
                    const layer = postcss.atRule({
                        name: "layer",
                        params: "fds.react-zoom-pan-pinch",
                        nodes: root.nodes,
                    });
                    root.removeAll();
                    root.append(layer);
                },
            },
        ],
        customCSSInjectedPath: () => {
            return "/react-zoom-pan-pinch.css";
        },
        customCSSPath: () => {
            return "/fullscreen-image-carousel/react-zoom-pan-pinch.css";
        },
    }),
    // Copies theme CSS files to dist, resolving @import and @mixin directives.
    copy({
        targets: [
            {
                /*
                 * Name the artefact rather than globbing `docs/*`. `.npmignore`
                 * is `**\/*` plus `!dist/**`, so anything landing in dist is
                 * published — and `docs/` also holds local, gitignored working
                 * documents (specs, plans). Globbing swept those into the
                 * package on any publish from a developer's tree. Add new
                 * entries here deliberately.
                 */
                src: "docs/component-catalog.json",
                dest: "dist/docs",
            },
            {
                src: "src/theme/styles/*.css",
                dest: "dist/theme/styles",
                transform: async (contents, filename) => {
                    const from = path.resolve("src/theme/styles", filename);
                    const result = await postcss([
                        postcssImports(),
                        postcssMixins({
                            mixinsFiles: path.resolve(
                                "src/theme/styles/presets/**/*.css"
                            ),
                        }),
                    ]).process(contents, { from });
                    // Inject `@layer fds` into the output CSS, ensuring
                    // that imports are hoisted to the top
                    const lines = result.css.split("\n");
                    const lastImportLineIndex = lines.findLastIndex((line) =>
                        line.trim().startsWith("@import")
                    );
                    const importLines = lines
                        .slice(0, lastImportLineIndex + 1)
                        .join("\n");
                    const cssLines = lines
                        .slice(lastImportLineIndex + 1)
                        .join("\n");
                    return `${importLines}\n@layer fds {\n${cssLines}\n}`;
                },
            },
        ],
        hook: "writeBundle",
    }),
];

const libraryBuildConfig = {
    input,
    output: [
        {
            dir: "dist",
            format: "esm",
            sourcemap: true,
            exports: "named",
            interop: "compat",
            preserveModules: true,
            preserveModulesRoot: "src",
            chunkFileNames: "chunks/[name].[hash].js",
            entryFileNames: (chunkInfo) => {
                if (chunkInfo.name.includes("node_modules")) {
                    return (
                        chunkInfo.name.replaceAll("node_modules", "external") +
                        ".js"
                    );
                }
                return "[name].js";
            },
        },
        {
            dir: "dist/cjs",
            format: "cjs",
            sourcemap: true,
            exports: "named",
            interop: "compat",
            chunkFileNames: "chunks/[name].[hash].js",
            preserveModules: true,
            preserveModulesRoot: "src",
            entryFileNames: (chunkInfo) => {
                if (chunkInfo.name.includes("node_modules")) {
                    return (
                        chunkInfo.name.replaceAll("node_modules", "external") +
                        ".js"
                    );
                }
                return "[name].js";
            },
        },
    ],
    plugins,
};

const codemodBuildConfig = {
    input: `codemods/run-codemod.ts`,
    output: {
        banner: "#!/usr/bin/env node",
        file: `dist/codemods/run-codemod.js`,
        sourcemap: true,
        exports: "named",
        format: "cjs",
    },
    plugins: [
        ...basePlugins,
        typescript({
            useTsconfigDeclarationDir: true,
            tsconfig: "tsconfig.codemods.json",
        }),
        copy({
            targets: [
                { src: "codemods/**/*", dest: "dist/codemods" },
                { src: "scripts/cli.js", dest: "dist/scripts" },
                { src: "skills/*", dest: "dist/skills" },
            ],
        }),
    ],
};

export default [libraryBuildConfig, codemodBuildConfig];
