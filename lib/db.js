export async function submitForm(data) {
  const res = await fetch(process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL, {
    method: "POST",
    body: JSON.stringify(data),
  });
  return res.json();
}
