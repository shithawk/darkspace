const CRISIS_PATTERN =
  /\b(kill myself|killing myself|suicide|suicidal|want to die|end my life|don't want to be alive|dont want to be alive|take my life)\b/i;

export function looksLikeCrisis(text: string) {
  return CRISIS_PATTERN.test(text);
}
