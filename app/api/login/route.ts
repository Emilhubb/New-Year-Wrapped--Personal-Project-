export async function POST(request: Request) {
  const { code } = (await request.json()) as { code?: unknown };
  const expectedCode = process.env.LOGIN_CODE;
  if (!expectedCode || typeof code !== "string" || code !== expectedCode) {
    return Response.json({ authorized: false }, { status: 401 });
  }

  return Response.json({ authorized: true });
}
