export default async (request, context) => {
  try {
    const url = new URL(request.url);
    const steamid = url.searchParams.get('steamid');

    if (!steamid) {
      return new Response(JSON.stringify({ error: 'Steam ID is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const apiKey = Deno.env.get('STEAM_WEB_API_KEY');
    const baseUrl = Deno.env.get('STEAM_WEB_URL');

    if (!apiKey || !baseUrl) {
      console.error('Missing API key or URL in environment variables');
      return new Response(JSON.stringify({ error: 'Server configuration error' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const fetchUrl = `${baseUrl}?key=${apiKey}&steamid=${steamid}`;

    const response = await fetch(fetchUrl);
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Steam API Error:', response.status, errorText);
      return new Response(JSON.stringify({ error: `Steam API Error: ${response.status}` }), {
        status: response.status,
      });
    }

    const data = await response.json();
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error fetching data:', error);
    return new Response(JSON.stringify({ error: 'Failed to fetch data from Steam API' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
