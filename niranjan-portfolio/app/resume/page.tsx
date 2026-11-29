import PageHeading from "@/components/PageHeading";
import { Download, Eye, FileText } from "lucide-react";

import { getFeatureState } from "@/lib/feature-manager";
export const dynamic = "force-dynamic";
export default async function Resume() {
  const { settings, mode } = await getFeatureState();
  if (!settings.resumeDownload || mode === "fallback") return <><PageHeading title="My" accent="Resume" subtitle="Resume access is currently unavailable."/><div className="glass rounded-2xl p-10 max-w-2xl mx-auto text-center">Please check back later or contact me through LinkedIn.</div></>;
  const resumeFile = "/api/resume";

  return (
    <>
      <PageHeading
        title="My"
        accent="Resume"
        subtitle="View or download my professional resume."
      />

      <div className="glass rounded-2xl p-10 max-w-2xl mx-auto text-center">

        {/* Resume Icon */}
        <div className="flex justify-center mb-6">
          <div className="p-5 rounded-2xl bg-cyan-500/10 border border-cyan-500/20">
            <FileText size={42} className="text-cyan-500" />
          </div>
        </div>

        {/* Professional Details */}
        <h2 className="text-2xl font-bold">
          Niranjan Ramesh
        </h2>

        <p className="mt-2 font-medium">
          DevOps | DevSecOps | Release Engineer
        </p>

        {/* Resume Description */}
        <p className="my-6 opacity-80 leading-relaxed">
          Explore my professional experience, technical expertise,
          key achievements, and certifications in DevOps,
          DevSecOps, and Release Engineering.
        </p>

        {/* Resume Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">

          {/* View Resume */}
          <a
            href={resumeFile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2
                       rounded-xl border border-cyan-500
                       px-6 py-4 font-bold
                       transition-all duration-300
                       hover:bg-cyan-500/10 hover:scale-105"
          >
            <Eye size={20} />
            View Resume
          </a>

          {/* Download Resume */}
          <a
            href={`${resumeFile}?download=1`}
            download="Niranjan_Ramesh_Resume.pdf"
            className="btn-primary"
          >
            <Download size={20} />
            Download PDF
          </a>

        </div>

        {/* Footer Information */}
        <p className="text-xs opacity-60 mt-6">
          PDF Document • Available for Download
        </p>

      </div>
    </>
  );
}