import { useEffect, useRef } from "react";
import StyledLink from "./StyledLink";

// Plays a muted looping clip only while it is on screen. Nothing downloads
// until the card scrolls into view; reduced-motion users get the poster and
// play controls instead of autoplay.
function ProjectVideo({ src, poster, label }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      video.controls = true;
      return;
    }
    if (!("IntersectionObserver" in window)) {
      video.play().catch(() => {});
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="project__image"
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
    />
  );
}

export default function Project({
  image,
  video,
  title,
  subtitle,
  description,
  imageAlt,
  liveLink,
  liveLabel = "Live",
  codeLink,
  featured = false,
}) {
  return (
    <div className={featured ? "project project--featured" : "project"}>
      {video ? (
        <ProjectVideo src={video} poster={image} label={imageAlt} />
      ) : (
        image && <img className="project__image" src={image} alt={imageAlt} />
      )}
      <div className="project__container">
        <h3>{title}</h3>
        <h4>{subtitle}</h4>
        <div className="project__description">
          <span>{description}</span>
        </div>
      </div>
      <div className="projects__link">
        {liveLink && <StyledLink href={liveLink}>{liveLabel}</StyledLink>}
        {codeLink && <StyledLink href={codeLink}>Code</StyledLink>}
      </div>
      <style jsx>{`
        .project {
          padding: 0px 20px;
          max-width: 50%;
        }

        .project--featured {
          max-width: 100%;
          display: grid;
          grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
          grid-template-rows: auto 1fr;
          column-gap: 40px;
          align-items: start;
        }

        .project--featured :global(.project__image) {
          grid-column: 1;
          grid-row: 1 / span 2;
          min-height: 0;
          margin-bottom: 0;
        }

        .project--featured .project__container,
        .project--featured .projects__link {
          grid-column: 2;
        }

        .project--featured .projects__link {
          margin-top: 20px;
        }

        .project :global(video.project__image) {
          display: block;
          width: 100%;
          height: auto;
          margin-bottom: 20px;
        }

        .project--featured .project__container {
          min-height: 0;
        }

        .project__image {
          width: 100%;
          height: auto;
          margin-bottom: 20px;
          min-height: 300px;
        }

        .projects__link {
          margin: 30px 0;
        }

        .project__container {
          min-height: 235px;
        }

        @media only screen and (max-width: 768px) {
          .project {
            max-width: 100%;
            margin: 20px 0;
          }

          .project__image {
            min-height: 0;
          }

          .project--featured {
            display: block;
          }

          .project--featured :global(.project__image) {
            margin-bottom: 20px;
          }

          .project__container {
            padding: 0;
          }
        }
      `}</style>
    </div>
  );
}
