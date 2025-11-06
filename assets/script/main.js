;(function () {
	
	const startDate = new Date('2024-11-01T00:00:00')
	const display = document.getElementById('display')
	const since = document.getElementById('since')

	function formatTime(diff) {
		const totalSec = Math.floor(diff / 1000)

		const days = Math.floor(totalSec / 86400)
		const hours = Math.floor((totalSec % 86400) / 3600)
		const minutes = Math.floor((totalSec % 3600) / 60)
		const seconds = totalSec % 60

		return {
			days,
			h: String(hours).padStart(2, '0'),
			m: String(minutes).padStart(2, '0'),
			s: String(seconds).padStart(2, '0'),
		}
	}

	function update() {
		const now = new Date()
		const diff = now.getTime() - startDate.getTime()

		const { days, h, m, s } = formatTime(diff)
		display.textContent = `${days} dias ${h} horas ${m} minutos e ${s} segundos`
	}


	update()
	setInterval(update, 1000)
})()
