function formatTime(date) {
    return new Date(date).toLocaleTimeString('es-MX', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    })
}

function formatDate(date) {

    if (!date) return 'Sin fecha'

    const fecha = new Date(date)

    return fecha.toLocaleDateString('es-MX', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    })
}


module.exports = {
    formatTime,
    formatDate
}