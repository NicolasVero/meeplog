export function limitText(text?: string | null, limit = 200): string {
  if (!text) {
    return '';
  }

  if (text.length < limit) {
    return text;
  }

  return text.slice(0, limit).trimEnd() + '...';
}

// export function capitalize(text?: string | null): string {
//   if (!text) {
//     return '';
//   }

//   return text[0].toUpperCase() + text.slice(1, text.length);
// }
