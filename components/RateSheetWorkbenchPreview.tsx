const STEPS = [
  { label: "Files", state: "done" },
  { label: "Rate tables", state: "done" },
  { label: "Adjustments", state: "current" },
  { label: "Repeat", state: "todo" },
  { label: "Publish", state: "todo" },
] as const;

const TABLES = [
  { name: "Conventional 30 Fixed", rows: "14", linked: true },
  { name: "Conventional 15 Fixed", rows: "12", linked: true },
  { name: "FICO × LTV", rows: "7 × 9", linked: false },
  { name: "Loan amount", rows: "6", linked: false },
];

/**
 * A drawing of the rate sheet workbench: the steps, the tables the assistant found, and its summary. Drawn rather than captured, so
 * the sample investor reads cleanly.
 */
export function RateSheetWorkbenchPreview() {
  return (
    <div
      className="workbench-preview"
      role="img"
      aria-label="The rate sheet workbench: steps Files, Rate tables, Adjustments, Repeat and Publish; the rate tables found on Harbor Wholesale's sheet; and the assistant's summary of the adjustments."
    >
      <div className="workbench-preview__main">
        <ol className="workbench-preview__steps">
          {STEPS.map((step) => (
            <li key={step.label} data-state={step.state}>
              {step.label}
            </li>
          ))}
        </ol>
        <p className="workbench-preview__title">Harbor Wholesale · rate sheet, Dec 2</p>
        <table className="workbench-preview__table">
          <thead>
            <tr>
              <th>Table</th>
              <th>Rows</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {TABLES.map((table) => (
              <tr key={table.name}>
                <td>{table.name}</td>
                <td>{table.rows}</td>
                <td data-linked={table.linked ? "true" : "false"}>
                  {table.linked ? "Linked" : "To review"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="workbench-preview__chat">
        <p className="workbench-preview__ask">What did you find on the adjustments page?</p>
        <p className="workbench-preview__answer">
          I read 11 adjustments in two sections. FICO × LTV is a grid with 7 rows and 9 columns. Two
          need you to confirm which products they apply to.
        </p>
      </div>
    </div>
  );
}
