
export function exportReview(reviewResult) {
  if (!reviewResult) return;

  const lines = [];

  lines.push("REVIEWLY AI - DOCUMENT REVIEW");
  lines.push("================================");
  lines.push("");

  lines.push(`Document: ${reviewResult.name}`);
  lines.push(`Overall Score: ${reviewResult.overallScore}/100`);
  lines.push("");

  lines.push("OVERVIEW");
  lines.push("--------------------------------");
  lines.push(reviewResult.overview);
  lines.push("");

  reviewResult.focusAreaFeedback.forEach((item) => {
    lines.push(`${item.focusArea.toUpperCase()} - ${item.score}/100`);
    lines.push("--------------------------------");

    lines.push("Summary:");
    lines.push(item.summary);
    lines.push("");

    lines.push("Strengths:");
    item.strengths.forEach((strength, index) => {
      lines.push(`${index + 1}. ${strength.title}`);
      lines.push(strength.explanation);
      lines.push("");
    });

    lines.push("Improvements:");
    item.improvements.forEach((improvement, index) => {
      lines.push(`${index + 1}. ${improvement.title}`);
      lines.push(improvement.explanation);
      lines.push(`Suggestion: ${improvement.suggestion}`);
      lines.push("");
    });
  });

  lines.push("CONCLUSION");
  lines.push("--------------------------------");
  lines.push(reviewResult.conclusion);

  const content = lines.join("\n");

  const blob = new Blob([content], {
    type: "text/plain;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `${reviewResult.name || "document"}-review.txt`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}
