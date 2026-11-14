import { IS_PUBLIC, ORG_NAME, REPO_URL, SUPPORTED_DISTRO } from '../../src/lib/site';

export const metadata = {
  title: 'Terms · DEVdots',
  description: 'Terms of use for DEVdots, an MIT-licensed Arch Linux dotfiles project.',
  robots: IS_PUBLIC ? { index: true, follow: true } : { index: false, follow: false },
};

// Plain-language terms for an MIT-licensed developer tool. The binding legal
// text is the LICENSE file in the repository; this page summarizes it and
// points there. Nothing here overrides the license.
export default function TermsPage() {
  return (
    <div className="container">
      <section>
        <div className="section-title">/TERMS</div>
        <p className="dim">
          Last updated: November 14, 2026. The full legal text is the{' '}
          <a href={`${REPO_URL}/-/blob/dev/LICENSE`}>LICENSE file</a> in the repository. If
          anything here and the license disagree, the license wins.
        </p>
      </section>

      <section>
        <div className="section-title">/WHAT_THIS_IS</div>
        <p>
          {ORG_NAME}dots is a collection of configuration files, scripts and an installer for
          {SUPPORTED_DISTRO.toLowerCase()}. It changes your system configuration when you run it:
          it replaces dotfiles, links configs into your home directory, and seeds wallpaper
          files. You run it on your own machine, at your own discretion.
        </p>
      </section>

      <section>
        <div className="section-title">/LICENSE</div>
        <p>
          The project is released under the MIT License. You may use, copy, modify, merge,
          publish, distribute, sublicense and sell copies, subject to the license conditions.
          The copyright notice and permission notice must be included in all copies or
          substantial parts of the software.
        </p>
      </section>

      <section>
        <div className="section-title">/NO_WARRANTY</div>
        <p>
          The software is provided &quot;as is&quot;, without warranty of any kind, express or
          implied, including but not limited to the warranties of merchantability, fitness for
          a particular purpose and noninfringement. In no event shall the authors or copyright
          holders be liable for any claim, damages or other liability arising from, out of or
          in connection with the software or its use.
        </p>
        <p>
          In practical terms: back up your configs before installing. The installer overwrites
          and replaces configuration files. Anything it breaks is yours to restore, though the{' '}
          <code>devdots doctor</code> command and the test suite exist to catch problems early.
        </p>
      </section>

      <section>
        <div className="section-title">/ACCEPTABLE_USE</div>
        <p>
          Fork it, remix it, rebrand it for your own setup, ship it inside your own projects.
          Do not present it as an official product of anyone other than its authors, and keep
          the license notice when you redistribute. There are no other restrictions.
        </p>
      </section>

      <section>
        <div className="section-title">/CHANGES</div>
        <p>
          These terms may be updated as the project develops. Changes are recorded in the
          repository history, and the date above shows when this page was last revised.
        </p>
      </section>
    </div>
  );
}
