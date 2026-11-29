import PageHeading from "@/components/PageHeading";
import ContactForm from "@/components/ContactForm";
import { getFeatureState } from "@/lib/feature-manager";
export const dynamic = "force-dynamic";
export default async function Contact() {
  const { settings, mode } = await getFeatureState();
  const enabled = settings.contactForm && mode !== "fallback";
  return <><PageHeading title="Get in" accent="Touch" subtitle={enabled ? "For opportunities, collaboration or technical discussions, send a message." : "Connect with me through LinkedIn."}/>{enabled ? <><ContactForm/><p className="text-center text-sm text-slate-400 mt-5">Contact email delivery requires configuring Resend in the environment.</p></> : <div className="glass rounded-2xl p-10 max-w-2xl mx-auto text-center"><p className="mb-6">The contact form is currently unavailable.</p><a className="btn-primary inline-flex" href="https://www.linkedin.com/in/niranjan-ramesh-290192/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a></div>}</>;
}
