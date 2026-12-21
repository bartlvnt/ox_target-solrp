// SolRP: in a plain browser (the design preview) there is no GetParentResourceName and no NUI
// to answer, so the call is only logged.
const inGame = typeof GetParentResourceName === "function";
const resource = inGame ? GetParentResourceName() : "ox_target";

export async function fetchNui(eventName, data) {
  if (!inGame) {
    console.log("[fetchNui]", eventName, data);
    return null;
  }

  const resp = await fetch(`https://${resource}/${eventName}`, {
    method: 'post',
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
    },
    body: JSON.stringify(data),
  });

  return await resp.json();
}
