import type { ComponentType, SVGProps } from "react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub, SiLeetcode } from "react-icons/si";
import { socialLinks } from "@/config/profile";
import type { SocialPlatform } from "@/config/profile";
import { cn } from "@/lib/cn";

const socialIcons: Record<SocialPlatform, ComponentType<SVGProps<SVGSVGElement>>> = {
  linkedin: FaLinkedinIn,
  github: SiGithub,
  leetcode: SiLeetcode,
};

type SocialLinksProps = {
  className?: string;
  itemClassName?: string;
  iconClassName?: string;
  showLabels?: boolean;
};

export function SocialLinks({
  className,
  itemClassName,
  iconClassName = "h-4 w-4",
  showLabels = false,
}: SocialLinksProps) {
  if (socialLinks.length === 0) return null;

  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {socialLinks.map((link) => {
        const Icon = socialIcons[link.id];
        return (
          <li key={link.id}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label} profile`}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-muted transition-colors duration-300 hover:border-gold/30 hover:text-gold",
                itemClassName,
              )}
            >
              <Icon aria-hidden="true" className={iconClassName} />
              {showLabels ? <span className="text-xs font-medium">{link.label}</span> : null}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
