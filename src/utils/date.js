function formatTime(date) {
    return new Date(date).toLocaleTimeString('es-MX', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    })
}

module.exports = {
    formatTime
}