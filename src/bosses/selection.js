// The alternate cycle is URL-scoped. The campaign map and save slots are shared.
export const alternate = typeof location !== 'undefined'
  && new URLSearchParams(location.search).get('lords') === 'vespers';
