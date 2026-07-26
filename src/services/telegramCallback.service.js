const faultService = require('./fault.service')

async function handleCallback(query) {
  const [command, faultId] = query.data.split('_')

  switch (command) {
    case 'ATTEND':
      await faultService.assignFault(faultId, query.from, query)
      break
  }
}

module.exports = {
  handleCallback,
}
