// services/countryService.js
// Fetches country information from the REST Countries API
// Used to display the learner's country details on the dashboard

const axios = require("axios");

const BASE_URL = "https://restcountries.com/v3.1";

// ============================================================
// Get basic info about a country by name
// ============================================================
async function getCountryByName(name) {
    console.log(`[CountryService] Fetching country data for: '${name}'`);

    try {
        const response = await axios.get(`${BASE_URL}/name/${encodeURIComponent(name)}`, {
            timeout: 5000  // Fail fast if the external API is slow
        });

        const country = response.data[0];

        // Return only the fields our application needs
        return {
            success: true,
            data: {
                name:       country.name.common,
                capital:    country.capital?.[0] || "Unknown",
                region:     country.region,
                population: country.population.toLocaleString(),
                currency:   getCurrency(country.currencies),
                flag:       country.flags?.svg || null
            }
        };

    } catch (error) {
        if (error.response) {
            // External API responded with an error status
            console.warn(`[CountryService] API error for '${name}': ${error.response.status}`);
            return {
                success: false,
                message: `Country '${name}' could not be found.`
            };
        } else if (error.code === "ECONNABORTED") {
            // Request timed out
            console.error("[CountryService] Request timed out");
            return {
                success: false,
                message: "The country information service is taking too long to respond."
            };
        } else {
            // Network error or other failure
            console.error("[CountryService] Request failed:", error.message);
            return {
                success: false,
                message: "Could not connect to the country information service."
            };
        }
    }
}

// ============================================================
// Helper — extract the first currency name from the object
// ============================================================
function getCurrency(currencies) {
    if (!currencies) return "Unknown";
    const code = Object.keys(currencies)[0];
    return `${currencies[code].name} (${code})`;
}

module.exports = { getCountryByName };