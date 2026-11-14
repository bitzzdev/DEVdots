import { IS_PUBLIC, REPO_URL } from '../../src/lib/site';

export const metadata = {
  title: 'License · DEVdots',
  description:
    'DEVdots is licensed under the DEVdots Custom License: private use and modification are free, public sharing needs credit, commercial use needs permission and an agreed fee.',
  robots: IS_PUBLIC ? { index: true, follow: true } : { index: false, follow: false },
};

// Single source of truth for the license text is the LICENSE file in the
// repo. This page states the license, links to the file, and shows the
// license header every redistribution must carry. The full text is never
// copied here so the page can never drift from the actual license.
export default function LicensePage() {
  return (
    <div className="container">
      <section>
        <div className="section-title">/LICENSE</div>
        <p>
          DEVdots is released under the <strong>DEVdots Custom License</strong>, Copyright (c)
          2026 bitzzdev (Dev Borah).
        </p>
        <p>
          <a href={`${REPO_URL}/-/blob/devdotsweb/LICENSE`}>Read the full LICENSE file on GitLab</a>
        </p>
      </section>

      <section>
        <div className="section-title">/PRIVATE_USE</div>
        <ul className="license-list">
          <li>Use, run, copy and modify the Software on your own machines.</li>
          <li>Keep private repos and private deployments of it.</li>
          <li>No permission and no fee needed for private use.</li>
        </ul>
      </section>

      <section>
        <div className="section-title">/PUBLIC_SHARING</div>
        <p>Public sharing, modified or unmodified, is welcome when you:</p>
        <ul className="license-list">
          <li>give clear credit to the DEVdots project and bitzzdev;</li>
          <li>
            link to the original repository (
            <a href={REPO_URL}>gitlab.com/bitzzdev/devdots</a>);
          </li>
          <li>keep this license notice and the copyright notice intact;</li>
          <li>state the significant changes you made, if any.</li>
        </ul>
        <p>Public sharing without visible credit is not permitted.</p>
      </section>

      <section>
        <div className="section-title">/COMMERCIAL_USE</div>
        <p>
          Commercial use is prohibited by default. It is allowed only with prior written
          permission from the DEVdots developer and after the agreed fee is paid. The fee can
          be one-time or periodic, as set by the developer and agreed with you in writing.
        </p>
        <p>
          <a href={REPO_URL}>Request commercial permission on GitLab</a>
        </p>
      </section>

      <section>
        <div className="section-title">/LICENSE_HEADER</div>
        <p>
          Every public redistribution must carry a credit like this header, summarizing the
          LICENSE file in the repository:
        </p>
        <pre className="block">{`DEVdots Custom License
Copyright (c) 2026 bitzzdev (Dev Borah). All rights reserved.

Private use and modification are permitted without permission or fee.
Public sharing requires clear credit to the DEVdots project and bitzzdev,
a link to the original repository, and this notice kept intact.
Commercial use is prohibited without prior written permission from the
DEVdots developer and payment of the agreed fee (one-time or periodic).

Full terms: https://gitlab.com/bitzzdev/devdots/-/blob/devdotsweb/LICENSE`}</pre>
      </section>

      <section>
        <div className="section-title">/NO_WARRANTY</div>
        <p>
          The license states the Software is provided as is, without warranty of any kind, and
          that the authors are not obligated to provide maintenance, support, updates or new
          versions. For the practical version of that, see <a href="/terms">the terms page</a>.
        </p>
      </section>
    </div>
  );
}
