/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,

  // Include the Private resume PDF in the serverless bundle
  outputFileTracingIncludes: {
    "/api/resume": [
      "./Private/Niranjan_Ramesh_Resume.pdf",
    ],
  },
};

export default nextConfig;