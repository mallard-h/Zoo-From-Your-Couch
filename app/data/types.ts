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

//Data from the Wikimedia API, along with the attribution info for each image
export interface AnimalImage {
    scientificName: string;
    title: string;
    imageUrl: string;
    originalUrl: string;
    descriptionUrl?: string;
    artist: string;
    credit: string;
    license: string;
    licenseUrl: string;
}

export interface DatabaseAnimal {
    id: string;
    name: string;
    species: string;
    exhibit: string;
    feeding_time: string;
    description: string;
}