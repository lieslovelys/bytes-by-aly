import worker from '../../src/worker/index'

interface PagesEnv {
  DB?: D1Database
  ASSETS: Fetcher
}

export const onRequest: PagesFunction<PagesEnv> = (context) => {
  if (!context.env?.DB) {
    return Response.json({ error: 'Missing DB binding in Pages environment' }, { status: 500 })
  }
  return worker.fetch(context.request as unknown as Request, context.env as unknown as Env)
}
