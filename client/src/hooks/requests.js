const URL = "http://localhost:5000";

async function httpGetPlanets() {
  const response = await fetch(`${URL}/planets`);
  return await response.json();
  // Load planets and return as JSON.
}

async function httpGetLaunches() {
  // Load launches, sort by flight number, and return as JSON.
  const response = await fetch(`${URL}/launches`);
  const fetchedLaunches = await response.json();
  return fetchedLaunches.sort((a, b) => {
    return a.flightNumber - b.flightNumber;
  });
}

async function httpSubmitLaunch(launch) {
  // Submit given launch data to launch system.
  try {
    return await fetch(`${URL}/launches`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(launch),
    });
  } catch (err) {
    return { ok: false };
  }
}

async function httpAbortLaunch(id) {
  try {
    const response = await fetch(`${URL}/launches/${id}`, {
      method: "DELETE",
    });

    // Check the HTTP status
    if (!response.ok) {
      return { ok: false, status: response.status };
    }

    return { ok: true };
  } catch (err) {
    console.log(err);
    return { ok: false, error: err };
  }
}


export { httpGetPlanets, httpGetLaunches, httpSubmitLaunch, httpAbortLaunch };
