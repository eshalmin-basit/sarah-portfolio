"use client";

import { AboutApp } from "./AboutApp";
import { CertificatesApp } from "./CertificatesApp";
import { ContactApp } from "./ContactApp";
import { ExperienceApp } from "./ExperienceApp";
import { GalleryApp } from "./GalleryApp";
import { ImpactApp } from "./ImpactApp";
import { ProjectsApp } from "./ProjectsApp";
import { ResumeApp } from "./ResumeApp";
import { SkillsApp } from "./SkillsApp";
import type { WinView } from "@/lib/store/useOS";

/** Maps the window's current history entry to the screen it should render. */
export function renderApp(view: WinView) {
  switch (view.appId) {
    case "about":
      return <AboutApp />;
    case "projects":
      return <ProjectsApp category={view.params?.cat} projectId={view.params?.id} />;
    case "experience":
      return <ExperienceApp orgId={view.params?.org} eventId={view.params?.event} />;
    case "impact":
      return <ImpactApp />;
    case "skills":
      return <SkillsApp />;
    case "gallery":
      return <GalleryApp />;
    case "certificates":
      return <CertificatesApp category={view.params?.cat} />;
    case "resume":
      return <ResumeApp />;
    case "contact":
      return <ContactApp />;
  }
}
