// Splits "Label: text" list entries so the label can be styled separately.
// Entries without a short "Label: " prefix come back as { label: null, text }.
const splitLabel = (str) => {
  const match = str.match(/^([^:]{2,40}):\s+(.+)$/);
  return match ? { label: match[1], text: match[2] } : { label: null, text: str };
};

export default splitLabel;
