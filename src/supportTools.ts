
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

export function searchFaq(query: string) {
  const words = query.toLowerCase().split(/\W+/).filter(
    (word) => word.length > 2,
  )

  if (words.length === 0) return []

  return FAQ
    .map((item) => {
      const content = `${item.question} ${item.answer}`.toLowerCase()
      const score = words.filter((word) => content.includes(word)).length

      return { ...item, score }
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
}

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

    return JSON.stringify(searchFaq(String(args.query ?? '')))
  },
}
