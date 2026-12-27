import { Header } from '@/components/layouts'
import { StatusBanner } from '@/components/ui'

export default function Home() {
	return (
		<div className='page-container flex flex-1 flex-col gap-5 py-6'>
			<Header />
			<main>
				<StatusBanner variant='under-development' className='bg-surface' />
			</main>
		</div>
	)
}
