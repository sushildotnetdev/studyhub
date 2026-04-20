import countries from '../data/countries.json'

export async function getCountries() {
  return structuredClone(countries)
}
