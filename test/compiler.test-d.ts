import type { Route } from '../src/compiler'
import type { TypedFetchResolvedMeta } from '../src/inference'
import type { MetadataRoutes } from './fixture/generated-metadata'
import { describe, expectTypeOf, it } from 'vitest'
import { compileRoutes } from '../src/compiler'
import './fixture/route-metadata'

describe('consumer-owned route metadata', () => {
  it('rejects a field no integration registered', () => {
    const route: Route = {
      segments: ['/api', '/cached'],
      metadata: {
        GET: {
          // @ts-expect-error only a registered field may be supplied
          unknownType: 'string',
        },
      },
    }

    compileRoutes([
      {
        routes: [route],
      },
    ])
  })

  it('resolves a registered field on the generated endpoint', () => {
    expectTypeOf<TypedFetchResolvedMeta<MetadataRoutes, '/api/cached', 'GET'>['cachePolicy']>().toEqualTypeOf<{ maxAge: 60 }>()
    expectTypeOf<TypedFetchResolvedMeta<MetadataRoutes, '/api/cached', 'GET'>['response']>().toEqualTypeOf<{ ok: true }>()
    expectTypeOf<TypedFetchResolvedMeta<MetadataRoutes, '/api/users/1', 'POST'>['cachePolicy']>().toEqualTypeOf<{ maxAge: 0 }>()
  })
})
