export default async function handler(req, res) {
    const city = req.query.city || 'Dehradun';
    const apiKey = process.env.WEATHER_API_KEY;

    if (!apiKey) {
        return res.status(500).json({ error: 'Server misconfigured: WEATHER_API_KEY not set' });
    }

    try {
        const response = await fetch(
            `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}`
        );

        if (!response.ok) {
            return res.status(response.status).json({ error: 'Weather provider returned an error' });
        }

        const data = await response.json();
        return res.status(200).json(data);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to fetch weather data' });
    }
}