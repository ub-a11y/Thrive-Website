import { build as esbuild, type Plugin } from "esbuild";
import { build as viteBuild } from "vite";
import { rm, readFile, access, constants, rename, unlink } from "fs/promises";
import { execSync } from "child_process";

const allowlist = [
  "@google/generative-ai",
  "axios",
  "compression",
  "connect-pg-simple",
  "cors",
  "date-fns",
  "drizzle-orm",
  "drizzle-zod",
  "express",
  "express-rate-limit",
  "express-session",
  "jsonwebtoken",
  "memorystore",
  "multer",
  "nanoid",
  "nodemailer",
  "openai",
  "passport",
  "passport-local",
  "pg",
  "stripe",
  "uuid",
  "ws",
  "xlsx",
  "zod",
  "zod-validation-error",
];

const pgNativePlugin: Plugin = {
  name: "pg-native-shim",
  setup(build) {
    build.onResolve({ filter: /\/native$/ }, (args) => {
      if (args.resolveDir.includes("node_modules/pg")) {
        return { path: args.path, namespace: "pg-native-shim" };
      }
    });
    build.onResolve({ filter: /pg-native/ }, () => {
      return { path: "pg-native", namespace: "pg-native-shim" };
    });
    build.onLoad({ filter: /.*/, namespace: "pg-native-shim" }, () => {
      return { contents: "module.exports = {};", loader: "js" };
    });
  },
};

async function compressVideos() {
  const videos = [
    "dist/public/RUSSELL_TESTIMONIAL.mp4",
    "dist/public/JACKIE_TESTIMONIAL.mp4",
    "dist/public/OLYMPIAN_TESTIMONIAL.mp4",
  ];

  for (const video of videos) {
    try {
      await access(video, constants.F_OK);
    } catch {
      console.log(`skipping ${video} (not found)`);
      continue;
    }

    const tmp = video.replace(".mp4", "_compressed.mp4");
    console.log(`compressing ${video}...`);
    try {
      execSync(
        `ffmpeg -y -i "${video}" -vf "scale='min(720,iw)':-2" -c:v libx264 -crf 28 -preset medium -c:a aac -b:a 128k -movflags +faststart "${tmp}"`,
        { stdio: "inherit" },
      );
      await rename(tmp, video);
      console.log(`compressed ${video}`);
    } catch (err) {
      console.warn(`warning: failed to compress ${video}:`, err);
      try { await unlink(tmp); } catch {}
    }
  }
}

async function buildAll() {
  console.log("pushing database schema...");
  execSync("drizzle-kit push --force", { stdio: "inherit" });

  await rm("dist", { recursive: true, force: true });

  console.log("building client...");
  await viteBuild();

  console.log("compressing videos...");
  await compressVideos();

  console.log("building server...");
  const pkg = JSON.parse(await readFile("package.json", "utf-8"));
  const allDeps = [
    ...Object.keys(pkg.dependencies || {}),
    ...Object.keys(pkg.devDependencies || {}),
  ];
  const externals = allDeps.filter((dep) => !allowlist.includes(dep));

  await esbuild({
    entryPoints: ["server/index.ts"],
    platform: "node",
    bundle: true,
    format: "cjs",
    outfile: "dist/index.cjs",
    define: {
      "process.env.NODE_ENV": '"production"',
    },
    plugins: [pgNativePlugin],
    minify: true,
    external: externals,
    logLevel: "info",
  });
}

buildAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
