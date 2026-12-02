import { useState } from "react";
import Head from "../components/Head";
import Burger, { MenuBar } from "../components/MobileNav";
import MainLink from "../components/MainLink";
import Link from "next/link";

export default function About() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Head title="Laura Carballo" />
      <div className="wrapper">
        <nav>
          <div className="logo">
            <div className="hero__text__title">
              <span className="hero__text__title_bold">Laura</span>
              <span className="hero__text__title_bold">Carballo</span>
            </div>
            <span className="hero__text__subtitle">Product Engineer</span>
          </div>
          <div className="mobile-menu">
            <Burger open={open} setOpen={setOpen} />
            <MenuBar open={open} setOpen={setOpen} />
          </div>
        </nav>
        <div className="content">
          <div className="content-p">
            <p>
              Hi, I'm <strong>Laura</strong>, a product engineer based in the
              Algarve, Portugal.
            </p>
            <p>
              Since 2021 I've built and owned Portfolio at Simply Wall St, the
              feature investors use to track their holdings, returns and dividends on a platform
              with more than 7 million users. I took it from a small bet to the
              company's core subscriber product and own it end to end: the
              roadmap, A/B tests, frontend across web, iOS and Android, releases
              and monitoring.
            </p>
            <p>
              Lately I've been bringing AI into how our team builds. I set up a
              multi-agent Claude Code workflow that migrated our entire Cypress
              suite to unit tests, making CI much faster, and helped the team
              adopt AI tooling for planning and code review. On the side I'm
              building a family AI assistant in TypeScript and Node, with a
              provider-agnostic LLM layer and pluggable services.
            </p>
            <p>
              I came to software from business. I studied Business
              Administration and Law and worked in account management at
              trivago. In 2020 I switched to code, first through an online
              bootcamp then teaching myself the rest while freelancing. Because
              of that path, I care about why a feature matters to the business
              as much as how it's built. I'm especially interested in design
              systems and accessibility and I've written about both for the
              LogRocket Blog and DEV Community.
            </p>
            <p>
              I speak Spanish, English and German. I'm open to fully remote
              roles with international teams.
            </p>
          </div>

          <MainLink href="/">Go back</MainLink>
        </div>

        <style jsx>{`
          .wrapper {
            width: 60%;
            margin: 30px auto;
          }

          nav {
            position: relative;
            display: flex;
            justify-content: space-between;
          }
          .mobile-menu {
            display: block;
          }

          .content {
            margin: 100px 0;
          }

          .content-p {
            font-size: 18px;
            line-height: 38px;
            letter-spacing: 0.6px;
          }
          .hero__text__title {
            display: flex;
            font-size: 40px;
            letter-spacing: -0.1em;
          }

          .hero__text__title_bold {
            display: block;
            color: #810000;
            margin-right: 10px;
          }

          .hero__text__title_stroke {
            display: block;
            -webkit-text-stroke: 2px #810000;
            color: #fff;
          }

          .hero__text__subtitle {
            margin-left: 2px;
            letter-spacing: 0em;
          }
          @media only screen and (max-width: 768px) {
            .wrapper {
              width: 85%;
              padding: 45px 0;
            }
          }
        `}</style>
      </div>
    </>
  );
}
