// src/utils/renderWithKaTeX.js
import React from "react";
import parse from "html-react-parser";
import katex from "katex";

export function renderWithKaTeX(htmlString) {
  return parse(htmlString, {
    replace: (domNode) => {
      if (domNode.type === "text") {
        const content = domNode.data;

        // Inline math: $...$
        const inlineSplit = content.split(/\$(.+?)\$/);
        if (inlineSplit.length > 1) {
          return (
            <>
              {inlineSplit.map((part, idx) =>
                idx % 2 === 1 ? (
                  <span
                    key={idx}
                    dangerouslySetInnerHTML={{
                      __html: katex.renderToString(part, { throwOnError: false }),
                    }}
                  />
                ) : (
                  part
                )
              )}
            </>
          );
        }
      }
    },
  });
}
