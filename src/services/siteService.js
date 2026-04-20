import sites from '../data/sites.json'

export async function getSites() {
  return structuredClone(sites)
}
