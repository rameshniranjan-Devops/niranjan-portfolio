/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,

  // Include the private resume PDF in the serverless bundle
  outputFileTracingIncludes: {
    "/api/resume": [
      "./private/Niranjan_Ramesh_Resume.pdf",
    ],
  },
};

export default nextConfig;