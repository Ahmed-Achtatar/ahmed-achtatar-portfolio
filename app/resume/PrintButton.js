'use client';

export default function PrintButton() {
  return <button className="print-button" type="button" onClick={() => window.print()}>Print / save as PDF</button>;
}
