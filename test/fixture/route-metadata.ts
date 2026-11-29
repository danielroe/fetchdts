import type { Route } from '../../src/compiler'

declare module '../../src/compiler' {
  interface RouteMetadataExtension {
    cachePolicy: unknown
  }
}

export const cached: Route = {
  segments: ['/api', '/cached'],
  metadata: {
    GET: { responseType: '{ ok: true }', cachePolicyType: '{ maxAge: 60 }' },
  },
}
