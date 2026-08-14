class ContextService {
  constructor() {
    this.contexts = new Map()
  }

  get(chatId) {
    return this.contexts.get(chatId) || {}
  }

  set(chatId, data) {
    const current = this.get(chatId)

    this.contexts.set(chatId, {
      ...current,
      ...data,
      updatedAt: new Date()
    })
  }

  clear(chatId) {
    this.contexts.delete(chatId)
  }
}

module.exports = new ContextService()