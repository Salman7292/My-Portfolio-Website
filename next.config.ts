import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/Paper.html", destination: "/publications", permanent: true },
      { source: "/Quizapp.html", destination: "/demos", permanent: true },
      { source: "/DataInsight.html", destination: "/demos", permanent: true },
      { source: "/codeDubging.html", destination: "/demos", permanent: true },
      { source: "/HousePrice.html", destination: "/demos", permanent: true },
      { source: "/DataAnlysis.html", destination: "/research", permanent: true },
      { source: "/Streamlit.html", destination: "/demos", permanent: true },
      { source: "/Machine.html", destination: "/research", permanent: true },
      { source: "/Deep.html", destination: "/research", permanent: true },
      { source: "/pythondevlopment.html", destination: "/demos", permanent: true },
      { source: "/LLM.HTML", destination: "/research", permanent: true },
      { source: "/LLM.html", destination: "/research", permanent: true },
    ];
  },
};

export default nextConfig;
