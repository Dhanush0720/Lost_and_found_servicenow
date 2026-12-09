// Read-only check: is ServiceNow Otto (AI Agents) licensed on the instance?
// Run with: npx now-sdk run check-product --auth <alias>
import { Connector } from '@servicenow/sdk-api'

export default async ({ credential }) => {
    const connector = new Connector(credential)
    const response = await connector.fetch(
        '/api/sn_build_agent/build_agent_api/isProductAvailable',
        { method: 'GET' },
        new URLSearchParams({ productId: 'primeSKU', scopeName: '' })
    )
    const body = await response.json()
    console.log(JSON.stringify({ available: body.result?.isAvailable === true }))
}
