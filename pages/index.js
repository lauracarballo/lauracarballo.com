import Posts from "../components/Blog";
import axios from "axios";
import { promises as fsPromises } from "fs";
import path from "path";
import Footer from "../components/Footer";
import Form, { Input, TextArea } from "../components/Form";
import Head from "../components/Head";
import NextHead from "next/head";
import Nav from "../components/Header";
import Icons from "../components/Icons";
import MainLink from "../components/MainLink";
import Project from "../components/Project";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Laura Carballo",
  jobTitle: "Product Engineer",
  url: "https://lauracarballo.com/",
  sameAs: [
    "https://github.com/lauracarballo",
    "https://www.linkedin.com/in/laura-carballo/",
  ],
};

export default function Home({ postList }) {
  return (
    <>
      <Head />
      <NextHead>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </NextHead>

      <Nav />

      <header>
        <div className="hero">
          <div className="hero__text animation-left">
            <h1 className="hero__text__title">
              <span className="hero__text__title_small">Hello, I'm</span>
              <span className="hero__text__title_bold">Laura</span>
              <span className="hero__text__title_bold">Carballo</span>
            </h1>
            <p className="hero__text__about">
              <span className="hero__text__about__title">
                Product Engineer
              </span>
              <span className="hero__text__about__subline">
                I build products end to end, from roadmap to release.
                For five years I've owned Portfolio at Simply Wall St, taking it
                from a small bet to the company's core subscriber feature.
              </span>
            </p>
            <div className="hero__links">
              <MainLink href="/about">Get to know me</MainLink>
              {/* TODO(laura): add public/laura-carballo-cv.pdf. This link 404s until it exists. */}
              <MainLink
                href="/laura-carballo-cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download CV
              </MainLink>
            </div>
          </div>
          <img
            className="hero__img animation-right"
            src="/laura.jpeg"
            alt="Laura Carballo"
          />
        </div>

        <div className="projects__animation">
          <h2 className="projects__title">Recent Work</h2>
          <div className="projects__svg">
            {/* <svg
              width="102"
              height="31"
              viewBox="0 0 102 31"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M96.6464 30.3536C96.8417 30.5488 97.1583 30.5488 97.3536 30.3536L100.536 27.1716C100.731 26.9763 100.731 26.6597 100.536 26.4645C100.34 26.2692 100.024 26.2692 99.8284 26.4645L97 29.2929L94.1716 26.4645C93.9763 26.2692 93.6597 26.2692 93.4645 26.4645C93.2692 26.6597 93.2692 26.9763 93.4645 27.1716L96.6464 30.3536ZM96.5 17V30H97.5V17H96.5Z"
                fill="#810000"
              />
              <path
                d="M84.9999 5.49999C98.1188 5.38114 97.1259 6.35697 96.9998 16.9999"
                stroke="#810000"
              />
              <line x1="85" y1="5.5" y2="5.5" stroke="#810000" />
            </svg> */}
          </div>
        </div>
      </header>
      <main>
        <section id="projects">
          <div className="row">
            <Project
              featured
              title="Portfolio at Simply Wall St"
              subtitle="The feature investors use to track their holdings, returns and dividends on a platform with more than 7 million users."
              description="I took it from a small bet to the company's core subscriber product, and I own it end to end: roadmap, A/B tests, releases and monitoring."
              video="/portfolio-demo.mp4"
              image="/portfolio-demo.jpg"
              imageAlt="Screen recording of the Simply Wall St demo portfolio: holdings, analysis, dividends and returns"
              liveLink="https://simplywall.st/portfolio/demo"
              liveLabel="Live demo"
            />
            {/* TODO(laura): add the family assistant card (no Code link) once public/family-assistant.* exists */}
          </div>
        </section>
        <section id="blog">
          <h2 className="h2__mobile">Writing</h2>
          <Posts postList={postList} />
        </section>
        <section id="skills">
          <h2 className="h2__mobile">Skills</h2>
          <div className="skills-icons">
            <Icons
              icons={[
                { name: "React" },
                { name: "TypeScript" },
                { name: "Node.js" },
                { name: "GraphQL" },
                { name: "Next.js" },
                { name: "React Query" },
                { name: "A/B testing" },
                { name: "Jest / RTL" },
                { name: "Claude Code" },
              ]}
            />
          </div>
        </section>

        <section id="contact">
          <h2 className="h2__mobile">Contact</h2>
          <div className="contact__container">
            <Form
              onSubmit={(event) => {
                const { name, email, message } = event.target;
                return {
                  name: name.value,
                  email: email.value,
                  content: message.value,
                };
              }}
            >
              <Input name="name" label="Name" />
              <Input name="email" type="email" label="Email" />
              <TextArea name="message" label="Message" />
            </Form>
            <div className="social-media">
              <a
                href="https://github.com/lauracarballo"
                aria-label="Go to Laura's GitHub Profile"
              >
                <i className="icon fab fa-github"></i>
              </a>
              <a
                href="mailto:laura.carballo14@gmail.com"
                aria-label="Write an email to Laura"
              >
                <i className="icon fa fa-envelope" aria-hidden="true"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/laura-carballo/"
                aria-label="Go to Laura's LinkedIn Profile"
              >
                <i className="icon fab fa-linkedin-in" aria-hidden="true"></i>
              </a>
            </div>
          </div>
          <p className="contact__location">
            Based in the Algarve, Portugal (WET). Open to fully remote roles.
          </p>
        </section>
      </main>
      <Footer />

      <style jsx>{`
        header {
          min-height: 760px;
          box-sizing: border-box;
          /* Room under the hero text for the absolutely positioned
             "Recent Work" heading, so longer copy grows the header
             instead of running into the heading and photo. */
          padding-bottom: calc(min(8rem, 6.5vw) + 60px);
          position: relative;
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;
        }

        .hero {
          padding: 0 70px;
        }

        .hero__text__greeting {
          margin-block-start: 0em;
          margin-block-end: 0em;
        }

        .hero__text__about {
          max-width: 35vw;
          line-height: 1.5;
          font-size: 22px;
          color: #000;
        }

        .hero__text__about__title {
          display: block;
          font-size: 35px;
          color: #810000;
        }

        .hero__text__about__subline {
          display: block;
          margin-top: 10px;
        }

        .hero__links {
          max-width: 35vw;
          display: flex;
          flex-wrap: wrap;
          gap: 30px;
        }

        .hero__text__title_small {
          font-size: 2.8rem;
          font-weight: 400;
          letter-spacing: 0.05em;
        }
        .hero__text__title_bold {
          display: block;
          color: #810000;
        }

        .hero__text__title_stroke {
          display: block;
          -webkit-text-stroke: 2px #810000;
          color: #ffefde;
        }

        #projects {
          padding: 0px 50px;
        }

        .row {
          display: flex;
          flex-direction: row;
          width: 100%;
          margin: 0 0 100px 0;
        }

        .projects__animation {
          position: absolute;
          left: 60px;
          bottom: -15px;
        }
        .projects__title {
          font-size: min(8rem, 6.5vw);
          white-space: nowrap;
        }

        .projects__svg {
          position: absolute;
          bottom: 35px;
        }

        .hero__img {
          position: absolute;
          right: -10px;
          /* Top edge lines up with the "Hello, I'm" line. */
          top: 2.75rem;
          /* Half the header, but never wider than the space right of
             "Carballo" (which ends ~490px in at every desktop width). */
          width: min(50%, calc(100% - 530px));
          height: auto;
        }

        #skills {
          padding: 0 70px;
        }

        .skills-icons {
          display: flex;
          flex-direction: row;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-evenly;
          width: 600px;
          margin: 40px auto;
        }
        #blog {
          padding: 0 70px;
        }

        #contact {
          padding: 0 70px;
        }

        .contact__container {
          display: flex;
          flex-direction: row;
          justify-content: space-between;
        }

        .contact__location {
          margin: 30px 0 0;
        }

         {
          /* @keyframes slidein-right {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0%);
          }
        }

        .animation-right {
          animation: 1.5s ease 0.5s forwards slidein-right;
          transform: translateX(100%);
        }

        @keyframes slidein-left {
          from {
            transform: translateY(100vh);
          }
          to {
            transform: translateY(0%);
          }
        }

        .animation-left {
          animation: 1.5s ease 0.5s forwards slidein-left;
          transform: translateY(100vh);
        } */
        }

        .icon {
          font-size: 1.2rem;
          margin: 0 20px;
        }

        .load {
          width: 15%;
          margin: 0 auto;
        }

        .social-media {
          display: flex;
          flex-direction: column;
          justify-content: space-around;
          align-items: center;
        }

        @media only screen and (max-width: 768px) {
          header {
            height: 1040px;
            min-height: 0;
            padding-bottom: 0;
          }

          .hero__links {
            max-width: none;
          }
          .hero {
            max-width: 100%;
            margin: 5vh 0;
            padding: 0 7vw;
          }

          .hero__img {
            position: relative;
            width: 100%;
            height: 350px;
            object-fit: cover;
            right: 2px;
            top: 30px;
          }

          .hero__text__about {
            max-width: 100%;
          }

          #projects {
            padding: 0;
          }

          #blog {
            padding: 0;
          }

          .projects__animation {
            position: static;
            text-align: center;
          }
          .projects__title {
            position: static;
            text-align: center;
            font-size: min(6rem, 15vw);
          }

          .row {
            flex-direction: column;
            margin: 0 0 20px 0;
          }

          .h2__mobile {
            text-align: center;
          }
          .skills-icons {
            width: 300px;
            padding: 0;
          }

          #contact {
            padding: 0;
          }

          #skills {
            padding: 0;
          }

          .contact__container {
            flex-direction: column;
          }

          .social-media {
            display: flex;
            flex-direction: row;
            justify-content: space-around;
            align-items: center;
            margin: 30px 0;
          }
        }
      `}</style>
    </>
  );
}

export async function getStaticProps() {
  const markdownDirectory = path.join(process.cwd(), "data");

  const markdownFiles = await fsPromises.readdir(markdownDirectory);

  const markdownPostList = markdownFiles.map((filename) => {
    const slug = filename.replace(/.md$/, "");
    const [year, month, date, ...rest] = slug.split("-");
    const createdAt = new Date(`${year} ${month} ${date}`).getTime();
    const title = rest.join(" ");

    return {
      slug,
      createdAt,
      title,
    };
  });

  const devToPostList = await getDevToPosts();

  return {
    props: {
      postList: [...markdownPostList, ...devToPostList],
    },
    revalidate: 1800,
  };
}

async function getDevToPosts() {
  if (!process.env.API_KEY) {
    console.warn("API_KEY is not set: skipping dev.to posts.");
    return [];
  }

  const { data } = await axios.get("https://dev.to/api/articles/me", {
    headers: {
      "Api-Key": process.env.API_KEY,
    },
  });

  return data.map((post) => {
    const {
      title,
      canonical_url,
      public_reactions_count,
      page_views_count,
      published_at,
      comments_count,
    } = post;
    return {
      isDevTo: true,
      title,
      url: canonical_url,
      createdAt: published_at,
      reactionsCount: public_reactions_count,
      viewsCount: page_views_count,
      commentsCount: comments_count,
    };
  });
}
