;(function () {
	const script = document.currentScript
	const publicKey = script?.dataset.widgetKey

	if (
		!publicKey ||
		!/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(publicKey)
	)
		return

	const origin = new URL(script.src).origin

	const mount = () => {
		if (document.querySelector(`iframe[data-widget-key="${publicKey}"]`)) return

		const iframe = document.createElement('iframe')
		iframe.title = 'Support chat'
		iframe.referrerPolicy = 'origin'
		iframe.src = `${origin}/widget/${encodeURIComponent(publicKey)}`
		iframe.dataset.widgetKey = publicKey
		iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin')

		Object.assign(iframe.style, {
			position: 'fixed',
			bottom: '0',
			right: '0',
			width: 'min(380px, 100vw)',
			height: 'min(624px, 100dvh)',
			border: '0',
			background: 'transparent',
			visibility: 'hidden',
			zIndex: '2147483000'
		})

		let isOpen = false
		let closeTimer

		const onMessage = event => {
			if (event.origin !== origin || event.source !== iframe.contentWindow)
				return

			const data = event.data

			if (
				!data ||
				data.type !== 'chat-widget:resize' ||
				typeof data.isOpen !== 'boolean'
			)
				return

			if (!Number.isFinite(data.width) || !Number.isFinite(data.height)) return

			iframe.style.left = data.position === 'left' ? '0' : 'auto'
			iframe.style.right = data.position === 'left' ? 'auto' : '0'
			iframe.style.visibility = 'visible'

			clearTimeout(closeTimer)

			const resize = () => {
				iframe.style.width = data.isOpen
					? 'min(380px, 100vw)'
					: `min(${Math.max(40, Math.min(380, data.width))}px, 100vw)`
				iframe.style.height = data.isOpen
					? 'min(624px, 100dvh)'
					: `min(${Math.max(40, Math.min(624, data.height))}px, 100dvh)`
			}

			if (isOpen && !data.isOpen) closeTimer = setTimeout(resize, 200)
			else resize()

			isOpen = data.isOpen
		}

		window.addEventListener('message', onMessage)
		document.body.appendChild(iframe)
	}

	if (document.body) mount()
	else document.addEventListener('DOMContentLoaded', mount, { once: true })
})()
