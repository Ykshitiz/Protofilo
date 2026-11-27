"use client";
import { GithubIcon, XIcon, LinkedinIcon, MailIcon, DownloadIcon } from "@/components/icons";
import { ProfileAvatar } from "@/components/profile-avatar";
import { contact, resume, site, socials } from "@/data/site";
export function Hero() {
  return <section id="profile" className="profile section-frame">
      <div className="profile-intro flex items-center gap-4">
        <ProfileAvatar />
        <div><h1>{site.name}</h1><p className="mt-1 text-xs text-fg-secondary">@{site.handle}</p></div>
      </div>
      <p className="availability"><span />{site.availability}</p>
      <p className="mt-5 leading-7">I build useful software and enjoy understanding the systems behind it—from backend services to the interfaces people use.</p>
      <p className="mt-2 text-fg-secondary leading-7">{site.positioning}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <a href={contact.mailto} className="group inline-flex h-11 items-center justify-center gap-2 rounded-md border border-line bg-card px-5 text-[13px] font-medium text-fg-secondary hover:border-line-strong hover:bg-card-elevated hover:text-fg"><MailIcon size={13} /> Send an email</a>
        <a href={resume.href} target="_blank" rel="noopener noreferrer" className="group inline-flex h-11 items-center justify-center gap-2 rounded-md border border-line bg-card px-5 text-[13px] font-medium text-fg-secondary hover:border-line-strong hover:bg-card-elevated hover:text-fg"><DownloadIcon size={13} /> Resume</a>
        <a href={socials.leetcode} target="_blank" rel="noopener noreferrer" className="group inline-flex h-11 items-center justify-center gap-2 rounded-md border border-line bg-card px-5 text-[13px] font-medium text-fg-secondary hover:border-line-strong hover:bg-card-elevated hover:text-fg">LeetCode ↗</a>
      </div>
      <p className="mt-6 text-xs text-fg-secondary">Find me online</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <a href={socials.github} target="_blank" rel="noopener noreferrer" className="group inline-flex h-11 items-center justify-center gap-2 rounded-md border border-line bg-card px-5 text-[13px] font-medium text-fg-secondary hover:border-line-strong hover:bg-card-elevated hover:text-fg"><GithubIcon size={14} /> GitHub</a>
        <a href={socials.x} target="_blank" rel="noopener noreferrer" className="group inline-flex h-11 items-center justify-center gap-2 rounded-md border border-line bg-card px-5 text-[13px] font-medium text-fg-secondary hover:border-line-strong hover:bg-card-elevated hover:text-fg"><XIcon size={13} /> Twitter</a>
        <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="group inline-flex h-11 items-center justify-center gap-2 rounded-md border border-line bg-card px-5 text-[13px] font-medium text-fg-secondary hover:border-line-strong hover:bg-card-elevated hover:text-fg"><LinkedinIcon size={14} /> LinkedIn</a>
      </div>
    </section>;
}



