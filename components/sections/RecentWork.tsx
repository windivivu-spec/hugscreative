"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import GlassButton from "@/components/ui/GlassButton";
import SectionLabel from "@/components/ui/SectionLabel";
import { Arrow } from "@/components/ui/Icons";
import VideoPreview from "@/components/ui/VideoPreview";
import { getVideoPreview, projects } from "@/data/projects";

const findProject = (id: string) => {
  const project = projects.find((item) => item.id === id);
  if (!project) throw new Error(`Missing Home showcase project: ${id}`);
  return project;
};

const featured = findProject("bvbank-commercial");
const secondVideo = findProject("acb-commercial");
const graphicProjects = [
  { project: findProject("kem-trang-tien"), width: 2000, height: 2000 },
  { project: findProject("vinamilk"), width: 2000, height: 2000 },
  { project: findProject("bonpas"), width: 1254, height: 1254 },
  { project: findProject("gennest"), width: 1080, height: 1080 },
  { project: findProject("yen-thien-viet"), width: 1080, height: 1080, desktopOnly: true },
  { project: findProject("oishi-kettle-pop"), width: 1080, height: 1350, desktopOnly: true },
  { project: findProject("oishi-kettle-pop"), image: "/media/showcase/oishi-kettle-pop/2.webp", width: 1080, height: 1350, desktopOnly: true },
  { project: findProject("bonpas"), image: "/media/Picture%20/BonPas/3.webp", width: 1534, height: 1920, desktopOnly: true },
];

export default function RecentWork() {
  const marqueeViewport = useRef<HTMLDivElement>(null);
  const interacting = useRef(false);
  const hovered = useRef(false);
  const drag = useRef<{ startX: number; lastX: number; lastTime: number; velocity: number; moved: boolean } | null>(null);
  const momentum = useRef(0);
  const suppressClick = useRef(false);
  const [dragging, setDragging] = useState(false);
  const resumeAfter = useRef(0);
  const video = featured.videos?.[0];
  const preview = video && getVideoPreview(video);
  const additionalVideo = secondVideo.videos?.[0];
  const additionalPreview = additionalVideo && getVideoPreview(additionalVideo);

  useEffect(() => {
    const viewport = marqueeViewport.current;
    if (!viewport) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let previous = 0;
    let remainder = 0;
    let groupWidth = 0;
    let frame = 0;

    const tick = (now: number) => {
      const group = viewport.querySelector<HTMLElement>(".recent-work-group");
      const width = group?.getBoundingClientRect().width ?? 0;
      if (!motion.matches && width > 0) {
        if (width !== groupWidth) {
          groupWidth = width;
          viewport.scrollLeft = width;
        }
        if (previous && !interacting.current && Math.abs(momentum.current) > 0.02) {
          const elapsed = Math.min(now - previous, 50);
          viewport.scrollLeft += momentum.current * elapsed;
          momentum.current *= Math.exp(-elapsed / 280);
        } else if (previous && !interacting.current && !hovered.current && now >= resumeAfter.current && !viewport.contains(document.activeElement)) {
          const cycleDuration = 60000;
          remainder += Math.min(now - previous, 50) * (width / cycleDuration);
          const pixels = Math.floor(remainder);
          if (pixels) {
            viewport.scrollLeft += pixels;
            remainder -= pixels;
          }
        }
      } else {
        groupWidth = 0;
      }
      previous = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const pauseAfterInteraction = () => {
    resumeAfter.current = performance.now() + 2000;
  };

  return (
    <section className="recent-work" aria-labelledby="recent-work-title">
      <SectionLabel index="04">A CLOSER LOOK AT OUR WORK</SectionLabel>
      <h2 id="recent-work-title">Recent <em>work.</em></h2>
      <div className="recent-work-featured-grid">
      <article className="recent-work-featured">
        {video && preview && (
          <Link href={`/work/${featured.id}`} className="recent-work-media" aria-label="View BVBank Visa project">
            <Image src={video.poster} alt="" width={1920} height={1076} sizes="(max-width: 767px) 90vw, 720px" />
            <VideoPreview src={preview} preload="auto" />
          </Link>
        )}
        <Link href={`/work/${featured.id}`} className="recent-work-caption">
          <h3>BVBank Visa</h3>
          <Arrow />
          <p>Brand film</p>
        </Link>
      </article>
      {additionalVideo && additionalPreview && (
        <article className="recent-work-featured recent-work-desktop-video">
          <Link href={`/work/${secondVideo.id}`} className="recent-work-media" aria-label="View ACB project">
            <Image src={additionalVideo.poster} alt="" width={1920} height={1086} sizes="(max-width: 767px) 90vw, 48vw" />
            <VideoPreview src={additionalPreview} preload="metadata" />
          </Link>
          <Link href={`/work/${secondVideo.id}`} className="recent-work-caption">
            <h3>ACB</h3>
            <Arrow />
            <p>Brand film</p>
          </Link>
        </article>
      )}
      </div>
      <div
        ref={marqueeViewport}
        className="recent-work-viewport"
        data-dragging={dragging}
        onPointerEnter={(event) => { if (event.pointerType === "mouse") hovered.current = true; }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") { hovered.current = false; pauseAfterInteraction(); }
        }}
        onPointerDown={(event) => {
          interacting.current = true;
          pauseAfterInteraction();
          if (event.pointerType === "mouse" && event.button === 0) {
            suppressClick.current = false;
            momentum.current = 0;
            drag.current = { startX: event.clientX, lastX: event.clientX, lastTime: performance.now(), velocity: 0, moved: false };
          }
        }}
        onPointerMove={(event) => {
          const current = drag.current;
          if (!current || event.pointerType !== "mouse") return;
          if (!current.moved && Math.abs(event.clientX - current.startX) > 5) {
            current.moved = true;
            suppressClick.current = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            setDragging(true);
          }
          if (current.moved) {
            const now = performance.now();
            const distance = current.lastX - event.clientX;
            const elapsed = Math.max(1, now - current.lastTime);
            current.velocity = Math.max(-2, Math.min(2, distance / elapsed));
            current.lastTime = now;
            event.currentTarget.scrollLeft += distance;
            event.preventDefault();
          }
          current.lastX = event.clientX;
        }}
        onPointerUp={(event) => {
          if (drag.current?.moved && document.activeElement instanceof HTMLElement && event.currentTarget.contains(document.activeElement)) {
            document.activeElement.blur();
          }
          if (drag.current?.moved && performance.now() - drag.current.lastTime < 100) {
            momentum.current = drag.current.velocity;
          }
          interacting.current = false;
          drag.current = null;
          setDragging(false);
          pauseAfterInteraction();
        }}
        onPointerCancel={() => { interacting.current = false; momentum.current = 0; drag.current = null; setDragging(false); pauseAfterInteraction(); }}
        onClickCapture={(event) => {
          if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; }
        }}
        onDragStart={(event) => event.preventDefault()}
        onTouchMove={pauseAfterInteraction}
        onTouchEnd={() => { interacting.current = false; pauseAfterInteraction(); }}
        onWheel={pauseAfterInteraction}
        onBlur={pauseAfterInteraction}
        onScroll={(event) => {
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          const viewport = event.currentTarget;
          const width = viewport.querySelector<HTMLElement>(".recent-work-group")?.getBoundingClientRect().width ?? 0;
          if (!width) return;
          if (viewport.scrollLeft < width / 2) viewport.scrollLeft += width;
          else if (viewport.scrollLeft > width * 1.5) viewport.scrollLeft -= width;
        }}
      >
        <div className="recent-work-track">
          {[true, false, true].map((duplicate, index) => (
            <div className="recent-work-group" key={index} aria-hidden={duplicate || undefined}>
              {graphicProjects.map(({ project, width, height, image, desktopOnly }, imageIndex) => (
                <article key={`${project.id}-${imageIndex}`} className={`recent-work-project${desktopOnly ? " recent-work-desktop-item" : ""}`} style={{ "--recent-ratio": width / height } as CSSProperties}>
                  <Link href={`/work/${project.id}`} className="recent-work-project-link" tabIndex={duplicate ? -1 : undefined}>
                    <div className="recent-work-card">
                      <div className="recent-work-media">
                        <Image src={image ?? project.image} alt={image ? `${project.name} supporting project visual` : project.alt} width={width} height={height} sizes="(max-width: 767px) 50vw, 20vw" />
                      </div>
                      <div className="recent-work-caption">
                        <h3>{project.name}</h3>
                        <Arrow />
                        <p>{project.category}</p>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
      <GlassButton href="/work" primary>Explore all work</GlassButton>
    </section>
  );
}
