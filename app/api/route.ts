/*
 * Author: Noah Stelmack
 * Date: December 6, 2026
 * Description: This file holds all the functions responsible for communicating with the APIs required for the project.
 *              Ensure that your .env.local file contains the right API key. Contact Noah if you need it.
 */


export async function GET(request: Request) {
  try {
    // Get the animal name from the URL
    const { searchParams } = new URL(request.url);
    const name = searchParams.get("name");
    
    const authHeader = request.headers.get("Authorization");
 
    if (!authHeader) {
      return Response.json({ error: "Log in first." }, { status: 401 });
    }

      
    // Make sure to validate input
    if (!name || !name.trim()) {
      return Response.json(
        { error: "Animal name is required" },
        { status: 400 }
      );
    }

      // API key is required with our chosen API
      //MAKE SURE IT IS IN YOUR ENV.LOCAL FOLDER
    const apiKey = process.env.API_NINJAS_KEY;

      //IF IT IS MISSING YOU WILL GET ERROR 500
    if (!apiKey) {
      return Response.json(
        { error: "API configuration is missing" },
        { status: 500 }
      );
    }

    // Using API key to get data from api-ninjas. 
    const response = await fetch(
      `https://api.api-ninjas.com/v1/animals?name=${encodeURIComponent(name)}`,
      {
        headers: {
          "X-Api-Key": apiKey,
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return Response.json(
        { error: "Failed to retrieve animal data" },
        { status: response.status }
      );
    }

    const data = await response.json();
    
    //json-ify the data if it is good and return it to whoever wants it
    return Response.json(data);

  } catch (error) {
    console.error("Animal API error:", error);

    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
