// Busable runs as its own Amplify app: master serves /busable (prod API),
// dev serves /busable-dev (dev API)
const BUSABLE_URL = "https://master.dawf8gc1a8ax2.amplifyapp.com";
const BUSABLE_DEV_URL = "https://dev.dawf8gc1a8ax2.amplifyapp.com";
// Korean study is a static Amplify app whose files live under /korean/
const KOREAN_URL = "https://master.d583o9uajdl76.amplifyapp.com";

const nextConfig = {
  reactCompiler: true,
  async rewrites() {
    return [
      { source: "/busable", destination: `${BUSABLE_URL}/busable` },
      { source: "/busable/:path*", destination: `${BUSABLE_URL}/busable/:path*` },
      { source: "/busable-dev", destination: `${BUSABLE_DEV_URL}/busable-dev` },
      { source: "/busable-dev/:path*", destination: `${BUSABLE_DEV_URL}/busable-dev/:path*` },
      { source: "/korean", destination: `${KOREAN_URL}/korean/index.html` },
      { source: "/korean/:path*", destination: `${KOREAN_URL}/korean/:path*` },
    ];
  },
};

export default nextConfig;
