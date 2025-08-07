import axios from "axios";

const GEO_API_KEY = import.meta.env.VITE_GEO_API_KEY;
const GEO_API_URL = import.meta.env.VITE_GEO_API_URL;

interface Suggestion {
  name: string;
  location: { lat: number; lng: number };
}

export const getPlacesSuggestions = async (
  query: string
): Promise<Suggestion[]> => {
  try {
    const response = await axios.get(`${GEO_API_URL}/geocode/autocomplete`, {
      params: {
        text: query,
        apiKey: GEO_API_KEY,
        format: "json",
      },
    });

    // Adjust this line depending on how your API returns results
    return (
      response.data?.results?.map((el: any) => ({
        name: el.formatted || el.address_line1 || "Unnamed Location",
        location: { lat: el.lat, lng: el.lon },
      })) || []
    );
  } catch (error) {
    console.error("Error fetching suggestions:", error);
    throw new Error("Failed to fetch place suggestions");
  }
};

interface Location {
  location: [number, number]; // [longitude, latitude]
}

interface DistanceMatrixResult {
  distance: number; // in meters
  time: number; // in seconds
  source_index: number;
  target_index: number;
}

interface RouteMatrixResponse {
  sources_to_targets: DistanceMatrixResult[][];
  sources: Location[];
  targets: Location[];
}

export async function getDistanceAndTime(
  sources: Location[],
  targets: Location[],
  mode: string = "drive"
) {
  const body = {
    mode,
    sources,
    targets,
  };

  try {
    const response = await axios.post<RouteMatrixResponse>(
      `${GEO_API_URL}/routematrix`,
      body,
      {
        params: { apiKey: GEO_API_KEY },

        headers: { "Content-Type": "application/json" },
      }
    );

    // Optionally, parse it to a simplified format:
    const matrix = response.data.sources_to_targets.map((row) =>
      row.map((entry) => ({
        from: response.data.sources[entry.source_index].location,
        to: response.data.targets[entry.target_index].location,
        distanceInKm: entry.distance / 1000,
        durationInMin: entry.time / 60,
      }))
    );

    return matrix[0][0]; // Return the first entry for simplicity
  } catch (error) {
    console.error("Error fetching route matrix:", error);
    throw error;
  }
}
