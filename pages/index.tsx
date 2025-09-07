import Image from "next/image";
import { Instagram, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Portfolio() {
  return (
    <div className="min-h-screen relative overflow-hidden text-white bg-gradient-to-b from-neutral-800 to-neutral-900">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/bg.jpg"
          alt="Background"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        <h1 className="text-6xl md:text-8xl font-serif mb-4 tracking-wide">Lokesh Godara</h1>

        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl text-white/90 font-light mb-2">AI Full Stack Developer</h2>
          <p className="text-lg md:text-xl text-white/80">3rd Year Student at DTU (Delhi Technological University)</p>
        </div>

        {/* Intro Text */}
        <div className="w-full max-w-2xl mb-10 px-4">
          <p className="text-white/90 text-lg leading-relaxed text-balance">
            Connect with me to explore innovative AI solutions and full-stack development projects. Let&apos;s build the
            future together with cutting-edge technology.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex gap-4 mb-8">
          <a href="https://www.linkedin.com/in/lokesh-godara-0785bb296" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Button
              size="icon"
              variant="ghost"
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 rounded-full w-12 h-12"
            >
              <Linkedin className="w-5 h-5" />
            </Button>
          </a>
          <a href="https://www.instagram.com/lokeshgodara.29" target="_blank" rel="noreferrer" aria-label="Instagram">
            <Button
              size="icon"
              variant="ghost"
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 rounded-full w-12 h-12"
            >
              <Instagram className="w-5 h-5" />
            </Button>
          </a>
          <a href="https://x.com/godaralokesh_29" target="_blank" rel="noreferrer" aria-label="X">
            <Button
              size="icon"
              variant="ghost"
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 rounded-full w-12 h-12"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </Button>
          </a>
          <a href="https://github.com/godaralokesh29" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Button
              size="icon"
              variant="ghost"
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 rounded-full w-12 h-12"
            >
              <Github className="w-5 h-5" />
            </Button>
          </a>
        </div>

        {/* Badge removed as requested */}
      </div>
    </div>
  );
}
