/*
 * Author: Noah Stelmack
 * Date: December 6, 2026
 * Description: This file holds all the functions responsible for communicating with the APIs required for the project.
 *              Ensure that your .env.local file contains the right API key. Contact Noah if you need it.
 */



export async function GET(request: Request) {
  try {
    //Grab animal name
    const { searchParams } = new URL(request.url);
    const name = searchParams.get("name");

    //Validation
    if (!name || !name.trim()) {
      return Response.json(
        { error: "Animal name is required" },
        { status: 400 }
      );
    }

    //Wikimedia requires custom parameters for their API (because of course they do)
    //searchTerm makes it easier for the API to find the animal you're looking for
    //Since we're passing it the name searched by the user

    const wikiParams = new URLSearchParams({
      action: "query",
      generator: "search",
      gsrsearch: name,
      gsrnamespace: "6",
      gsrlimit: "5",
      prop: "imageinfo",
      iiprop: "url|extmetadata",
      iiurlwidth: "600",
      format: "json",
    });

    //Using Wikimedia API
    const response = await fetch(
      `https://commons.wikimedia.org/w/api.php?${wikiParams}`,
      {
        headers: {
          "User-Agent": "Zoo From Your Couch/1.0 (animal image search)",
        },
      }
    );

    if (!response.ok) {
      return Response.json(
        { error: "Failed to retrieve animal images" },
        { status: response.status }
      );
    }

    const data = await response.json();

    //Return all image data
    return Response.json(data);

  } catch (error) {
    console.error("Wikimedia API error:", error);

    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
