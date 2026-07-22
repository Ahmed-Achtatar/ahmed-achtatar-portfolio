import Link from 'next/link';
import PrintButton from './PrintButton';

const whatsappUrl = 'https://wa.me/212706235893?text=Hello%20Ahmed%2C%20I%27d%20like%20to%20talk%20about%20a%20project.';

export const metadata = {
  title: 'Resume - Ahmed Achtatar',
  description: 'Resume for Ahmed Achtatar, software, AI, and data professional.',
};

export default function ResumePage() {
  return (
    <main className="resume-page">
      <div className="resume-toolbar"><Link href="/">&larr; Back to portfolio</Link><div className="resume-toolbar-actions"><a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a><PrintButton /></div></div>
      <header className="resume-header"><div><h1>Ahmed<br />Achtatar</h1><div className="resume-contact"><span>Casablanca, Morocco</span><span>+212 706 235 893</span><span>ahmedacht2017@gmail.com</span><span>linkedin.com/in/ahmed-achtatar</span></div></div><p className="resume-headline">Software, AI, and data professional building practical web, software, and AI-enabled solutions.</p></header>
      <section className="resume-section"><p className="resume-label">Profile</p><p>Master&apos;s graduate in Artificial Intelligence and Big Data with hands-on experience across web development, AI-enabled tools, data systems, and software delivery.</p></section>
      <section className="resume-section"><p className="resume-label">Selected project work</p><div className="resume-item"><div><strong>LuxFakya</strong><br /><small>E-commerce</small></div><div><h2>Premium retail storefront</h2><p>Responsive shopping experience for dates, nuts, candied fruit, and gift boxes.</p></div></div><div className="resume-item"><div><strong>DeepBass</strong><br /><small>Product brand</small></div><div><h2>Premium audio storefront</h2><p>Product-led experience for headphones, earphones, cables, and speakers.</p></div></div><div className="resume-item"><div><strong>Vedbots.com</strong><br /><small>Commercial AI</small></div><div><h2>Customer support automation</h2><p>AI chatbot product for training, deploying, and managing business support assistants.</p></div></div></section>
      <section className="resume-section"><p className="resume-label">Experience highlights</p><div className="resume-item"><div><strong>AI &amp; web</strong><br /><small>Internship</small></div><div><h2>Smart Transformation</h2><p>Developed single-page applications for IR4Lab and Smart Transformation; supported DocCerts, a document-authenticity initiative.</p></div></div><div className="resume-item"><div><strong>Web + AI</strong><br /><small>Internship</small></div><div><h2>EPG Competence Center</h2><p>Built a school website with AI-powered course recommendations, student-support workflows, and conversational chatbots.</p></div></div><div className="resume-item"><div><strong>Web + SEO</strong><br /><small>Internship</small></div><div><h2>Guide Web Agency</h2><p>Supported WordPress delivery and SEO activities; built a requirements-gathering tool for client website needs.</p></div></div></section>
      <section className="resume-section"><p className="resume-label">Technical toolkit</p><div className="resume-skills"><div><b>AI &amp; data</b>LLMs, RAG, scikit-learn, Pandas, NumPy, Spark</div><div><b>Web &amp; programming</b>React, Angular, Node.js, PHP, Python, JavaScript, TypeScript</div><div><b>Data &amp; infrastructure</b>PostgreSQL, MySQL, MongoDB, Redis, Git, Docker, Linux</div></div></section>
      <section className="resume-section"><p className="resume-label">Education</p><div className="resume-item"><div><strong>Master&apos;s</strong></div><div><h2>Artificial Intelligence and Big Data</h2></div></div><div className="resume-item"><div><strong>University Diploma</strong></div><div><h2>Computer Science</h2></div></div><div className="resume-item"><div><strong>Professional Bachelor&apos;s</strong></div><div><h2>Big Data Infrastructure, Processing &amp; Analysis</h2></div></div></section>
      <footer className="resume-footer"><span>Open to software, AI, and data opportunities</span><span>Arabic / French / English</span></footer>
    </main>
  );
}
