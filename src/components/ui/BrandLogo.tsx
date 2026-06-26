import Image from "next/image";
import clsx from "clsx";

type BrandLogoProps = {
  brand: "wework" | "welocity";
  className?: string;
  priority?: boolean;
  /** light = black WeWork on white pages; dark = white WeWork on dark surfaces */
  tone?: "light" | "dark";
};

const sizes = {
  wework: { width: 96, height: 26, defaultClass: "h-5 w-auto" },
  welocity: { width: 130, height: 36, defaultClass: "h-6 w-auto md:h-7" },
};

export function BrandLogo({
  brand,
  className,
  priority,
  tone = "light",
}: BrandLogoProps) {
  const { width, height, defaultClass } = sizes[brand];
  const src = brand === "wework" ? "/wework-logo.png" : "/welocity-logo.png";
  const alt = brand === "wework" ? "WeWork" : "Welocity";

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={clsx(
        defaultClass,
        brand === "wework" && tone === "light" && "logo-wework",
        tone === "dark" && "brightness-0 invert",
        className,
      )}
      priority={priority}
    />
  );
}
