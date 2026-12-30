export const name = 'github-hello-example'
export const inject = ['tools']

export function apply(ctx) {
  ctx.tools.register({
    name: 'github_hello',
    description:
      'Return a short greeting from the GitHub-installed DSH example plugin. Use this to verify that the example plugin is loaded and working.',
    parameters: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          description: 'The name to greet. Defaults to DSH when omitted or blank.',
        },
      },
      additionalProperties: false,
    },
    output: {
      schema: { type: 'string' },
      render(_args, value) {
        return [{ type: 'text', text: value }]
      },
    },
    async execute(args) {
      const input = args && typeof args.name === 'string' ? args.name.trim() : ''
      const target = input ? input.slice(0, 80) : 'DSH'
      return `Hello, ${target}! This greeting comes from the DSH GitHub example plugin.`
    },
  })
}
