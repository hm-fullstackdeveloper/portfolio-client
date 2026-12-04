import React from "react";
import { About } from "@/components/sections/about";
import { AboutPreview } from "@/components/sections/about-preview";
import { Contact } from "@/components/sections/contact";
import { ContactCta } from "@/components/sections/contact-cta";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { SkillsPreview } from "@/components/sections/skills-preview";

const Page = () => {
    return (
        // `id="home"` is the target for the Navbar/Footer "Home" links.
        <div id="home">
            <Hero />
            <AboutPreview />
            <SkillsPreview />
            <About />
            <Skills />
            <FeaturedProjects />
            <Projects />
            <ContactCta />
            <Contact />
        </div>
    );
};

export default Page;
