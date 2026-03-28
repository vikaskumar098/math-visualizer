export function parseInput(text) {
  const lower = text.toLowerCase();

  // Speed A
  const speedA =
    parseInt(lower.match(/train\s*a.*?(\d+)/)?.[1]) ||
    parseInt(lower.match(/a.*?(\d+)/)?.[1]) ||
    60;

  // Speed B
  const speedB =
    parseInt(lower.match(/train\s*b.*?(\d+)/)?.[1]) ||
    parseInt(lower.match(/b.*?(\d+)/)?.[1]) ||
    80;

  // Distance (more reliable)
  const distance =
    parseInt(lower.match(/(\d+)\s*(km|kilometer)/)?.[1]) || 200;

  return { speedA, speedB, distance };
}