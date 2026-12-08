export const metadata = { title: "User Manual — Claims Portal" };

export default function HelpPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-1">User Manual</h1>
      <p className="text-sm text-gray-500 mb-8">Claims Portal — Youth Care Property Damage</p>

      <Section title="Overview">
        <p>
          The Claims Portal lets staff process youth care property damage claims end-to-end — from
          pulling tickets out of Desk365 through to generating the signed-off application form.
        </p>
        <p className="mt-2">The core workflow is:</p>
        <ol className="mt-2 list-decimal list-inside space-y-1 text-gray-700">
          <li>A Desk365 ticket is set to <strong>Claims – Actioning</strong> status.</li>
          <li>Staff sync the ticket into the portal using the <strong>Sync Desk365</strong> button.</li>
          <li>The AI assessment runs and extracts details from the ticket and attachments.</li>
          <li>A coordinator reviews the assessment, edits if needed, and generates the application form.</li>
        </ol>
      </Section>

      <Section title="Signing in">
        <p>
          The portal uses your Microsoft account (the same one you use for Office 365). Go to the
          portal URL and click <strong>Sign in with Microsoft</strong>. You will be redirected to the
          Microsoft login page and back once authenticated.
        </p>
        <p className="mt-2">
          If you see an <strong>Access Denied</strong> error, your account has not yet been granted
          access. Contact your administrator to be added to the allowed users list.
        </p>
        <p className="mt-2">Sessions stay active for 24 hours. After that, sign in again.</p>
      </Section>

      <Section title="Syncing tickets from Desk365">
        <p>The portal does not sync automatically. You trigger a sync whenever you are ready to pull in new tickets.</p>
        <ol className="mt-3 list-decimal list-inside space-y-1 text-gray-700">
          <li>Open the <strong>Claims Queue</strong> (the main page after sign-in).</li>
          <li>Click <strong>Sync Desk365</strong> in the top-right of the queue.</li>
          <li>Wait a few seconds. The button shows a spinner while it runs.</li>
          <li>A message appears: <em>&ldquo;X new tickets pulled in&rdquo;</em> or <em>&ldquo;No new tickets found&rdquo;</em>.</li>
          <li>The queue refreshes automatically with any new claims.</li>
        </ol>
        <p className="mt-3 text-sm text-gray-600">
          Only tickets with status <strong>Claims – Actioning</strong> in Desk365 are imported. If a
          ticket is not appearing, check its status in Desk365 first.
        </p>
      </Section>

      <Section title="The Claims Queue">
        <p>
          The Claims Queue lists all damage claims pulled into the portal. Each row shows the ticket
          number, property, claimant name, date received, and current processing state.
        </p>
        <table className="mt-4 w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-2 text-left font-medium">State</th>
              <th className="px-4 py-2 text-left font-medium">Meaning</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {[
              ["QUEUED", "Waiting to be assessed"],
              ["COLLECTING", "Fetching attachments and evidence from Desk365"],
              ["ANALYSING", "AI is reading the evidence and building the assessment"],
              ["NEEDS_REVIEW", "Assessment complete — ready for a coordinator to review"],
              ["APPROVED", "Coordinator has signed off"],
              ["REJECTED", "Claim has been rejected"],
            ].map(([state, meaning]) => (
              <tr key={state}>
                <td className="px-4 py-2 font-mono text-xs text-gray-800">{state}</td>
                <td className="px-4 py-2 text-gray-700">{meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-sm text-gray-600">
          Use the filter bar at the top to search by property, claimant name, or ticket number, or
          filter by state using the tab buttons.
        </p>
      </Section>

      <Section title="Reviewing a claim">
        <p>Click any claim row to open the claim detail view. This shows:</p>
        <ul className="mt-2 list-disc list-inside space-y-1 text-gray-700">
          <li><strong>Ticket details</strong> — the original Desk365 ticket number, subject, property, and dates.</li>
          <li><strong>Evidence files</strong> — all attachments pulled from the ticket (photos, quotes, invoices). Click any file to open it.</li>
          <li><strong>AI Assessment</strong> — the extracted incident details, damage items, amounts, and a validation summary.</li>
        </ul>
        <p className="mt-3">
          If the assessment looks correct, click <strong>Approve</strong> to mark the claim ready for
          form generation. If the claim should not proceed, click <strong>Reject</strong> and enter a
          reason.
        </p>
        <p className="mt-2">
          You can edit individual fields in the assessment (claimant name, incident description, item
          amounts, etc.) before approving. Changes are saved as you type.
        </p>
      </Section>

      <Section title="Running the AI assessment">
        <p>
          When a ticket is first synced, the assessment starts automatically. It moves through{" "}
          <code className="text-xs bg-gray-100 px-1 py-0.5 rounded">COLLECTING</code> →{" "}
          <code className="text-xs bg-gray-100 px-1 py-0.5 rounded">ANALYSING</code> →{" "}
          <code className="text-xs bg-gray-100 px-1 py-0.5 rounded">NEEDS_REVIEW</code> as it completes.
        </p>
        <p className="mt-2">
          The assessment typically takes <strong>1–2 minutes</strong>. The button shows{" "}
          <em>&ldquo;Running… (may take a minute)&rdquo;</em> to confirm it is in progress.
        </p>
        <p className="mt-2">
          <strong>If a claim is stuck in COLLECTING or ANALYSING</strong>, use the{" "}
          <strong>Force Re-run</strong> button on the claim detail page. This resets the state and
          runs the full assessment again from scratch.
        </p>
        <p className="mt-2">
          <strong>To re-run a completed assessment</strong> (e.g. after new evidence is added to the
          Desk365 ticket), open the claim and click <strong>Reanalyse</strong>. The previous
          assessment is replaced.
        </p>
      </Section>

      <Section title="Generating the application form">
        <p>
          Once a claim is <strong>Approved</strong>, a <strong>Generate Form</strong> button appears
          on the claim detail page.
        </p>
        <ol className="mt-3 list-decimal list-inside space-y-1 text-gray-700">
          <li>Click <strong>Generate Form</strong>.</li>
          <li>The portal fills in the government Contingency Property Damage Application Form using the assessed details.</li>
          <li>A DOCX file downloads automatically to your computer.</li>
          <li>Open the file in Word, review it, and print or submit as required.</li>
        </ol>
        <p className="mt-3 text-sm text-gray-600">
          The form includes claimant details, incident description, damaged items with costs, and the
          total claimed amount.
        </p>
      </Section>

      <Section title="Tips and troubleshooting">
        <div className="space-y-4">
          <TroubleshootItem title="A ticket is not appearing after sync">
            Check that its status in Desk365 is exactly <strong>Claims – Actioning</strong> (capital
            A). Any other status will not be imported.
          </TroubleshootItem>
          <TroubleshootItem title="Claim is stuck in COLLECTING or ANALYSING">
            Open the claim and click <strong>Force Re-run</strong>. If it gets stuck again, wait 2–3
            minutes and try once more — the database may be waking up after inactivity. If the error
            persists, contact your administrator.
          </TroubleshootItem>
          <TroubleshootItem title="Assessment says no evidence found">
            The Desk365 ticket may have no attachments, or attachments were added after the ticket was
            first synced. Add the files to the ticket in Desk365 and click <strong>Reanalyse</strong>.
          </TroubleshootItem>
          <TroubleshootItem title="Generated form has content cut off on the left">
            Regenerate the form. If the problem persists, let your administrator know.
          </TroubleshootItem>
          <TroubleshootItem title="Sign-in loops or Configuration error">
            Clear your browser cookies for the portal domain and try again. If the error code shown
            is <strong>Configuration</strong>, contact the administrator — there may be an issue with
            the server environment variables.
          </TroubleshootItem>
          <TroubleshootItem title="Who to contact">
            For access issues or persistent errors, contact your MSQ IT administrator.
          </TroubleshootItem>
        </div>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-lg font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-200">
        {title}
      </h2>
      <div className="text-gray-700 leading-relaxed">{children}</div>
    </section>
  );
}

function TroubleshootItem({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="font-medium text-gray-900">{title}</p>
      <p className="mt-0.5 text-gray-700">{children}</p>
    </div>
  );
}
