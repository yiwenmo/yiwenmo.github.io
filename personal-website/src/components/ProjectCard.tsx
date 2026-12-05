import Image from 'next/image';
import Link from "next/link";
import React from "react";

type ProjectCardProps = {
    title: string;
    image: string;
    link: string;
    description: string;
    tag?: string;
    imagePosition?: string; // CSS object-position for the cover image
};

const ProjectCard: React.FC<ProjectCardProps> = ({ title, image, link, description, tag, imagePosition = "top" }) => {
  return (
    <Link
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-2xl overflow-hidden border border-white/10 bg-white/[0.04] backdrop-blur-sm transition duration-300 hover:-translate-y-1.5 hover:border-white/30 hover:bg-white/[0.08] hover:shadow-xl hover:shadow-black/40"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-white">
        <Image
          src={`/${image}`}
          alt={title}
          fill
          className="transition-transform duration-500 group-hover:scale-105"
          style={{ objectFit: 'cover', objectPosition: imagePosition }}
          unoptimized
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        {tag && <span className="mb-2 text-[11px] font-medium uppercase tracking-widest text-gray-500">{tag}</span>}
        <h3 className="font-semibold text-gray-100 mb-1">{title}</h3>
        <p className="text-sm text-gray-400 flex-1">{description}</p>
      </div>
    </Link>
  );
};

export default ProjectCard;
