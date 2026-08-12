async function ping(req, res) {
  console.log('Peticion recibida')
  console.log(req.body)

  res.status(200).json({
    success: true,
    message: 'Stela API OK',
    serverTime: new Date(),
  })
}

module.exports = {
  ping,
}
