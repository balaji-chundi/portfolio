import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center py-32 text-center">
        <Image
          src="/profile_pic.jpg"
          alt="Balaji Chundi"
          width={160}
          height={160}
          className="rounded-full border border-gray-700 mb-6 shadow-lg"
          priority
        />
        <h1 className="text-5xl font-bold text-white mb-4">
          Data Scientist: Solving Complexity with Applied Intelligence
        </h1>
        <p className="text-gray-400 max-w-xl text-lg">
          I'm a fast-paced AI developer who thrives on complex systems.
          My products are built to solve the messiest real-world issues: be it correcting thousands of claims or
          mastering document intelligence and they are designed from the ground up to be highly scalable and instantly adaptable.
          I transform intricate problems into robust, intelligent solutions.
        </p>

        <div className="flex gap-4 mt-8">
          <a
            href="#projects"
            className="px-6 py-3 bg-blue-600 rounded-lg font-medium hover:bg-blue-700"
          >
            Explore Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-gray-600 rounded-lg font-medium hover:border-white"
          >
            Contact
          </a>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="px-6 py-24 bg-gray-900">
        <h2 className="text-3xl font-semibold mb-12 text-center">Featured Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Project 1 */}
          <div className="p-6 bg-gray-800 rounded-xl hover:scale-[1.02] transition">
            <h3 className="text-xl font-bold mb-2">Claim Verification & Correction</h3>
            <p className="text-gray-400 text-sm">
              Rule-based + Deep Learning pipeline improving accuracy and reducing manual effort.
            </p>
            <a className="text-blue-500 mt-4 inline-block hover:underline" href="#">
              View Case Study →
            </a>
          </div>

          {/* Project 2 */}
          <div className="p-6 bg-gray-800 rounded-xl hover:scale-[1.02] transition">
            <h3 className="text-xl font-bold mb-2">DONUT for OCR Automation</h3>
            <p className="text-gray-400 text-sm">
              Swin Transformer + BART decoder for end-to-end document processing with fine-tuning.
            </p>
            <a className="text-blue-500 mt-4 inline-block hover:underline" href="#">
              View Case Study →
            </a>
          </div>

          {/* Project 3 */}
          <div className="p-6 bg-gray-800 rounded-xl hover:scale-[1.02] transition">
            <h3 className="text-xl font-bold mb-2">Agentic Framework for Data Validation</h3>
            <p className="text-gray-400 text-sm">
              Multi-agent pipeline using planners & execution agents for automated corrections.
            </p>
            <a className="text-blue-500 mt-4 inline-block hover:underline" href="#">
              View Case Study →
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-24">
        <h2 className="text-3xl font-semibold mb-6">About Me</h2>
        <p className="text-gray-400 max-w-3xl">
          I’m Balaji — a Data Scientist specializing in ML systems that actually work in
          production. I love solving unstructured data challenges with scalable architectures and
          measurable business impact.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-24 bg-gray-900">
        <h2 className="text-3xl font-semibold mb-6">Let’s connect</h2>
        <p className="text-gray-400 mb-6">Open to opportunities and collaborations!</p>
        <a
          href="mailto:example@gmail.com"
          className="px-6 py-3 bg-blue-600 rounded-lg font-medium hover:bg-blue-700"
        >
          Email Me
        </a>
      </section>
    </main>
  );
}
