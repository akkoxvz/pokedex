import { Cache } from "../cache/pokecache.js"

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2"
    private cache: Cache

    constructor(cacheInterval: number) {
      this.cache = new Cache(cacheInterval)
    }

    closeCache() {
      this.cache.stopReapLoop()
    }

    async fetchPokemon(name: string): Promise<Pokemon> {
      const url = `${PokeAPI.baseURL}/pokemon/${name}`
      const cached = this.cache.get<Pokemon>(url)

      if (cached) {
        return cached
      }

      try {
        const response = await fetch(url)

        if (!response.ok) {
          throw new Error(`${response.status} ${response.statusText}`)
        }
        const pokemon: Pokemon = await response.json()
        this.cache.add(url, pokemon)
        return pokemon
      } catch (err) {
        throw new Error(`Error fetching pokemon '${name}: ${(err as Error).message}`)
      }
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        if (!pageURL) {
            pageURL = `${PokeAPI.baseURL}/location-area?offset=0&limit=20`
        }

        const cachedResponse = this.cache.get<ShallowLocations>(pageURL)

        if (cachedResponse) {
          return cachedResponse
        }

        try {
            const response = await fetch(pageURL)

            if (!response.ok) {
                throw Error(`${response.status} ${response.statusText}`)
            }
            const locations: ShallowLocations = await response.json()
            this.cache.add(pageURL, locations)
            return locations
        } catch (err) {
            throw new Error(`Error fetching locations: ${(err as Error).message}`)
        }

    }

    async fetchLocation(locationName: string): Promise<Location> {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}`
        const cached = this.cache.get<Location>(url)
        if (cached) {
          return cached
        }

        try {
            const response = await fetch(url)

            if (!response.ok) {
                throw new Error(`${response.status} ${response.statusText}`)
            }

            const location: Location = await response.json()
            this.cache.add(url, location)
            return location
        } catch (err) {
            throw new Error(`Error fetching location '${locationName}': ${(err as Error).message}`)
        }
            
    }
}

export type ShallowLocations = {
    count: number;
    results: {
        name: string;
        url: string;
    }[];
    next: string;
    previous: string;
}

export type Location = {
  encounter_method_rates: {
    encounter_method: {
      name: string;
      url: string;
    };
    version_details: {
      rate: number;
      version: {
        name: string;
        url: string;
      };
    }[];
  }[];
  game_index: number;
  id: number;
  location: {
    name: string;
    url: string;
  };
  name: string;
  names: {
    language: {
      name: string;
      url: string;
    };
    name: string;
  }[];
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
    version_details: {
      encounter_details: {
        chance: number;
        condition_values: any[];
        max_level: number;
        method: {
          name: string;
          url: string;
        };
        min_level: number;
      }[];
      max_chance: number;
      version: {
        name: string;
        url: string;
      };
    }[];
  }[];
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  is_default: boolean;
  order: number;
  weight: number;
  types: {
    slot: number;
    type: {
      name: string;
      url: string
    }
  }[];
  stats: {
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    }
  }[]
}