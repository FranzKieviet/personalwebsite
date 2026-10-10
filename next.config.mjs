// Busable runs as its own Amplify app with basePath "/busable"
const BUSABLE_URL = "https://master.dawf8gc1a8ax2.amplifyapp.com";
// Korean study is a static Amplify app whose files live under /korean/
const KOREAN_URL = "https://master.d583o9uajdl76.amplifyapp.com";

const nextConfig = {
  reactCompiler: true,
  async rewrites() {
    return [
      { source: "/busable", destination: `${BUSABLE_URL}/busable` },
      { source: "/busable/:path*", destination: `${BUSABLE_URL}/busable/:path*` },
      { source: "/korean", destination: `${KOREAN_URL}/korean/index.html` },
      { source: "/korean/:path*", destination: `${KOREAN_URL}/korean/:path*` },
    ];
  },
};

export default nextConfig;
