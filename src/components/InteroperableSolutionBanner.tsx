import { useState } from "react";

export function InteroperableSolutionBanner() {
  const [showBanner, setShowBanner] = useState(true);
  return (
    <>
      {showBanner && (
        <aside className="breakout-grid-toc bg-kern-feedback-warning-background py-24">
          <div className="flex items-start justify-between gap-40">
            <div className="max-w-800 space-y-8">
              <p>
                <b>
                  „Lösung für ein interoperables Europa“ nach Art. 7 der
                  Verordnung (EU) 2024/903
                </b>
              </p>
              <p>
                Eine Prüfung, ob diese Lösung genutzt werden kann, ist bei
                Interoperabilitätsbezug verpflichtend.
              </p>
            </div>
            <button
              onClick={() => setShowBanner(false)}
              className="kern-btn kern-btn--tertiary"
              aria-label="Schließen"
              type="button"
            >
              <span
                className="kern-icon kern-icon--close kern-icon--default"
                aria-hidden="true"
              ></span>
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
