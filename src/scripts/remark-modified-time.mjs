import { execFileSync } from "node:child_process";

export function remarkModifiedTime() {
  return function (tree, file) {
    const filepath = file.history[0];
    let commitTimes = [];
    try {
      const result = execFileSync("git", [
        "log",
        "--follow",
        "--pretty=format:%cI",
        "--",
        filepath,
      ]);
      commitTimes = result.toString().trim().split(/\r?\n/).filter(Boolean);
    } catch {
      // Git history is unavailable in builds without .git (such as Docker).
    }

    if (commitTimes.length > 1) {
      file.data.astro.frontmatter.lastModified = commitTimes[0];
    } else {
      delete file.data.astro.frontmatter.lastModified;
    }
  };
}
