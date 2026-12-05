import { NotionAPI } from 'notion-client'

class SiteNotionAPI extends NotionAPI {
  async fetch<T>(options: Parameters<NotionAPI['fetch']>[0]): Promise<T> {
    const response = await super.fetch<T>(options)
    normalizeRecordMap(response)
    return response
  }
}

function normalizeRecordMap(response: unknown) {
  if (!response || typeof response !== 'object' || !('recordMap' in response)) {
    return
  }

  const recordMap = (response as { recordMap?: Record<string, any> }).recordMap
  if (!recordMap) return

  for (const table of ['block', 'collection', 'collection_view', 'notion_user']) {
    const records = recordMap[table]
    if (!records || typeof records !== 'object') continue

    for (const [id, record] of Object.entries(records)) {
      let normalizedRecord = record as any
      while (
        normalizedRecord?.value?.value &&
        typeof normalizedRecord.value.value === 'object'
      ) {
        normalizedRecord = normalizedRecord.value
      }
      records[id] = normalizedRecord
    }
  }
}

export const notion = new SiteNotionAPI({
  apiBaseUrl: process.env.NOTION_API_BASE_URL,
  kyOptions: {
    headers: {
      'user-agent': 'fisicaubwiki-static-website/2.0.0'
    }
  }
})
