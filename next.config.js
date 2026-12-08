
const isStaticExport = process.env.DMV_STATIC_EXPORT === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(isStaticExport ? { output: "export" } : {}),

  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        port: "",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        port: "",
      },
    ],
  },

  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: [
        {
          loader: "@svgr/webpack",
          options: {
            svgo: false,
          },
        },
      ],
    });

    config.optimization = {
      ...config.optimization,
      splitChunks: {
        ...config.optimization.splitChunks,
        minSize: 50000,
        maxInitialRequests: 15,
        maxAsyncRequests: 15,
        // No forced "styles" cacheGroup: it merged every route's CSS into one
        // ~1.2 MB render-blocking file. Next now ships per-route CSS.
      },
    };

    return config;
  },

  compiler: {
    styledComponents: true,
  },

  // Bootstrap is compiled from source (src/styles/bootstrap-custom.scss);
  // hide its Sass deprecation warnings in build output.
  sassOptions: {
    quietDeps: true,
    silenceDeprecations: ["import", "global-builtin", "color-functions"],
  },

  experimental: {
    // Do NOT enable experimental `inlineCss`: on this site it causes a React
    // hydration error (#418), which re-renders the whole page in the browser
    // and makes Total Blocking Time worse.
    optimizePackageImports: [
      "react-bootstrap",
      "react-slick",
      "react-before-after-slider-component",
    ],
  },
};

module.exports = nextConfig;
