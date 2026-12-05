import SectionHeading from "@/components/SectionHeading";

export default function Blog() {
  const posts = [
    {
      title: "PhD Application Journey",
      link: "https://hackmd.io/@winniemyiwen/PhDapplication",
      description: "How I applied to US PhD programs, shared for anyone who needs it (in Chinese)."
    },
    {
      title: "PyTorch Installation",
      link: "https://hackmd.io/@winniemyiwen/PyTorch_installation",
      description: "Step-by-step guide for installing PyTorch with CUDA support."
    },
    {
      title: "WSL2 VHDX Cleanup",
      link: "https://hackmd.io/@winniemyiwen/WSL2_vhdx",
      description: "How to shrink WSL2 virtual disks and free up your C drive when Docker cache grows unexpectedly."
    },
    {
      title: "C++ Notes",
      link: "https://hackmd.io/@winniemyiwen/winniemo",
      description: "Contains my notes and solutions to several C++ problems I worked on during a past class."
    }
  ];

  return (
    <section id="blog" className="py-24 bg-white text-gray-900">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading>Blog</SectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {posts.map((post) => (
            <a
              key={post.title}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-6 border border-gray-200 bg-white hover:border-gray-900 transition-colors duration-300"
            >
              <h3 className="font-semibold mb-2 text-gray-900">{post.title}</h3>
              <p className="text-gray-500 text-sm">{post.description}</p>
            </a>
          ))}
        </div>
        <a
          href="https://hackmd.io/@winniemyiwen"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-8 text-xs uppercase tracking-[0.15em] text-gray-500 underline underline-offset-[6px] decoration-gray-300 hover:text-gray-900 hover:decoration-gray-900 transition-colors"
        >
          All notes on HackMD
        </a>
      </div>
    </section>
  );
}
