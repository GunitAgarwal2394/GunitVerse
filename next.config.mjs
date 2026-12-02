const isDev = process.env.NODE_ENV === "development";

const nextConfig = {
  output: "export",
  basePath: isDev ? "" : "/GunitVerse",
  assetPrefix: isDev ? "" : "/GunitVerse/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;