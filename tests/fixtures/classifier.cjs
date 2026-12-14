// Installed only in the integration-test child process.
const realFetch = global.fetch
global.fetch = async (url, options) => {
  if (String(url) !== 'https://api.openai.com/v1/chat/completions') {
    return realFetch(url, options)
  }
  const request = JSON.parse(options.body)
  const { question } = JSON.parse(request.messages[1].content)
  const content =
    question === 'what are his odoo skills'
      ? 'odoo'
      : 'UNAPPROVED PROVIDER TEXT'
  return Response.json({ choices: [{ message: { content } }] })
}
