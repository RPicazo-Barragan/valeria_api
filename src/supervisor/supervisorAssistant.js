const telegramService = require('../services/telegram.service')
const intentRouter = require('../supervisor/intentRouter')

async function handleMessage(msg){

    return intentRouter.handleMessage(msg)

}

module.exports = {
  handleMessage,
}
