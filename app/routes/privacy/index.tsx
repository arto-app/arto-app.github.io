import { createRoute } from "honox/factory";

export default createRoute((c) => {
  return c.render(
    <article class="doc">
      <header class="doc-masthead">
        <span class="doc-eyebrow">Privacy</span>
        <h1 class="doc-title">What this website measures</h1>
        <p class="doc-lead">
          This page is about the website you are reading. It does not describe
          the Arto app.
        </p>
      </header>

      <section class="doc-section">
        <h2 class="doc-section-title">What is measured</h2>
        <p class="doc-p">
          The website uses Google Analytics, loaded through Google Tag Manager,
          to learn which pages are read and where readers come from. It sets
          cookies in your browser, such as <code class="doc-code">_ga</code>, to
          tell one visitor from another. Google receives the address of the
          page, the page that led you there, your browser and kind of device,
          and an approximate location.
        </p>
        <p class="doc-p">
          The other websites under lambdalisue.com are measured together with
          this one, so visits to several of them can be recognised as coming
          from the same browser.
        </p>
        <p class="doc-p">
          Google handles this data as described in{" "}
          <a href="https://policies.google.com/technologies/partner-sites">
            How Google uses information from sites or apps that use its services
          </a>
          .
        </p>
      </section>

      <section class="doc-section">
        <h2 class="doc-section-title">How to refuse</h2>
        <p class="doc-p">
          Use a content blocker that stops Google Analytics, or install Google's{" "}
          <a href="https://tools.google.com/dlpage/gaoptout">opt-out add-on</a>.
          Every page works without the measurement.
        </p>
        <p class="doc-p">
          Deleting the cookies removes what tells your browser from others, but
          the next page you open sets them again.
        </p>
      </section>

      <section class="doc-section">
        <h2 class="doc-section-title">Questions</h2>
        <p class="doc-p">
          Ask in{" "}
          <a href="https://github.com/arto-app/arto-app.github.io/issues">
            an issue
          </a>{" "}
          of the website's repository. Issues are public.
        </p>
      </section>
    </article>,
    { title: "Privacy — Arto", current: "privacy" }
  );
});
