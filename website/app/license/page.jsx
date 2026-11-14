import { IS_PUBLIC, REPO_URL } from '../../src/lib/site';

export const metadata = {
  title: 'License · DEVdots',
  description: 'DEVdots is MIT licensed. The binding text lives in the LICENSE file in the repository.',
  robots: IS_PUBLIC ? { index: true, follow: true } : { index: false, follow: false },
};

// Single source of truth for the license text is the LICENSE file in the
// repo. This page states the license, links to the file, and shows the
// notice every redistribution must carry. The full text is never copied here
// so the page can never drift from the actual license.
export default function LicensePage() {
  return (
    <div className="container">
      <section>
        <div className="section-title">/LICENSE</div>
        <p>
          DEVdots is released under the <strong>MIT License</strong>, Copyright (c) 2026
          bitzzdev.
        </p>
        <p>
          <a href={`${REPO_URL}/-/blob/dev/LICENSE`}>Read the full LICENSE file on GitLab</a>
        </p>
      </section>

      <section>
        <div className="section-title">/WHAT_YOU_CAN_DO</div>
        <ul className="license-list">
          <li>Use the dotfiles, installer and CLI on any number of machines.</li>
          <li>Modify, remix and rebrand them for your own setup.</li>
          <li>Redistribute originals or your modified versions, including in commercial work.</li>
          <li>Sublicense and sell copies, under the same notice requirement.</li>
        </ul>
      </section>

      <section>
        <div className="section-title">/WHAT_YOU_MUST_DO</div>
        <ul className="license-list">
          <li>
            Include the copyright notice and the MIT permission notice in all copies or
            substantial portions of the software.
          </li>
        </ul>
      </section>

      <section>
        <div className="section-title">/NOTICE_TEXT</div>
        <p>Every redistribution must carry this notice:</p>
        <pre className="block">{`MIT License

Copyright (c) 2026 bitzzdev

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`}</pre>
      </section>

      <section>
        <div className="section-title">/NO_WARRANTY</div>
        <p>
          The license states the software is provided as is, without warranty of any kind. For
          the practical version of that, see <a href="/terms">the terms page</a>.
        </p>
      </section>
    </div>
  );
}
