/*
 * Author: Noah Stelmack
 * Date: December 6, 2026
 * Description: Defines the data that we will be using from the API.
 *              This is a cherry-picked selection of the most interesting for a zoo context. Left out a lot of science nonsense
 */

export interface Animal {
  name: string;

  taxonomy: {
    kingdom?: string;
    family?: string;
    scientific_name?: string;
  };

  locations: string[];

  characteristics: {
    prey?: string;
    name_of_young?: string;
    group_behavior?:	string;
    estimated_population_size?: string;
    biggest_threat?:	string;
    habitat?: string;
    diet?: string;
    lifestyle?: string;
    group?: string;
    top_speed?: string;
    lifespan?: string;
    weight?: string;
    height?: string;

  };
}

/*
 * An animal managed by zoo admins (stored in our own Supabase table, unlike the API Ninjas data above).
 */
export interface ZooAnimal {
  id: string;
  name: string;
  species: string;
  exhibit: string;
  feeding_time: string;
  image_url: string;
  description: string;
  on_display: boolean;
}

// Anything a user can favorite: an API Ninjas animal or one of the zoo's own animals
export type FavoriteItem = Animal | ZooAnimal;

export const isZooAnimal = (item: FavoriteItem): item is ZooAnimal => "id" in item;

// Unique key used to store/remove a favorite. Zoo animals are keyed by id so a zoo "Lion"
// and an API Ninjas "Lion" don't collide (API animals keep their plain name, as before).
export const favoriteKey = (item: FavoriteItem): string =>
  isZooAnimal(item) ? `zoo:${item.id}` : item.name;
