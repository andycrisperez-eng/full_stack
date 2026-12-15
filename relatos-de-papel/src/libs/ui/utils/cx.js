/**
 * Une clases CSS e ignora los valores vacíos (false, null, undefined, '').
 *
 * @param {...(string | false | null | undefined)} classes
 * @returns {string}
 */
export function cx(...classes) {
  return classes.filter(Boolean).join(' ')
}
