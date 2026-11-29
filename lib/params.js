export class BadRequest extends Error {}

export function text(value, maxLength, fallback = '') {
  const result = String(value ?? fallback).trim();
  if (result.length > maxLength) {
    throw new BadRequest(`text must be at most ${maxLength} characters, was ${result.length}`);
  }
  return result;
}

export function number(value, fallback, min, max) {
  if (value === undefined || value === '') {
    return fallback;
  }
  const result = Number(value);
  if (!Number.isFinite(result)) {
    throw new BadRequest(`expected a number, got "${value}"`);
  }
  return Math.min(max, Math.max(min, result));
}

export function choice(value, options, fallback) {
  if (value === undefined || value === '') {
    return fallback;
  }
  const key = String(value).toLowerCase();
  if (!(key in options)) {
    throw new BadRequest(`unknown value "${value}", expected one of ${Object.keys(options).join(', ')}`);
  }
  return key;
}

export function flag(value) {
  return value === '' || value === 'true' || value === '1';
}

export function colors(value) {
  if (!value) {
    return undefined;
  }
  const list = String(value).split(',').map(color => color.trim().replace('#', '').toLowerCase());
  for (const color of list) {
    if (!/^[0-9a-f]{6}$/.test(color)) {
      throw new BadRequest(`colors must be 6-digit hex values like ff5f6d, got "${color}"`);
    }
  }
  return list.map(color => '#' + color);
}

export function escapeXml(value) {
  return value.replace(/[<>&"']/g, char => `&#${char.charCodeAt(0)};`);
}
