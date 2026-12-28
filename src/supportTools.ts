
import type { ToolDefinition, ToolSource } from '@tensorpass/aiconnect'

const FAQ = [
  {
    question: 'How do I reset my password?',
    answer: 'Visit the login page and select Forgot Password. Follow the instructions sent to your registered email.',
  },
  {
    question: 'How can I report a failed payment?',
    answer: 'Please keep your transaction reference and contact the support team so the payment can be investigated.',
  },
  {
    question: 'I cannot log into my account.',
    answer: 'Check your email and password, confirm your internet connection, and try resetting your password if necessary.',
  },
  {
    question: 'How do I contact customer support?',
    answer: 'Please provide your issue and preferred contact details so the support team can assist you.',
  },
]

const definitions: ToolDefinition[] = [
  {
    name: 'search_faq',
    description: 'Search KING Support frequently asked questions for answers about accounts, passwords, payments and customer support.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'The customer support question or topic to search for.',
        },
      },
      required: ['query'],
    },
  },
]

export const supportTools: ToolSource = {
  listTools: async () => definitions,

  async callTool(name, args) {
    if (name !== 'search_faq') {
      throw new Error(`Unknown tool: ${name}`)
    }

    const query = String(args.query ?? '').toLowerCase()

    const results = FAQ.filter((item) =>
      `${item.question} ${item.answer}`
        .toLowerCase()
        .split(/\W+/)
        .some((word) => word.length > 2 && query.includes(word)),
    )

    return JSON.stringify(results)
  },
}
